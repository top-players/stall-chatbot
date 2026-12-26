import { supabase } from '../services/supabaseClient'

export const FALLBACK_MESSAGE =
  "I can only answer questions about today's stalls, their items, and prices. Please contact the event help desk for anything else."

export const INVALID_STALL_RANGE_MESSAGE =
  'Valid stall numbers are 1 to 15. Please enter a number between 1 and 15, or tap "Back to Stall List".'

export const BOT_STATES = {
  MAIN_MENU: 'MAIN_MENU',
  AWAITING_STALL_NUMBER: 'AWAITING_STALL_NUMBER',
  AWAITING_ITEM_SEARCH: 'AWAITING_ITEM_SEARCH',
}

export const MAIN_MENU_REPLIES = [
  { label: 'Back to Stall List', action: 'BACK_TO_STALL_LIST' },
  { label: 'Find Stall (1–15)', action: 'MENU_FIND_STALL' },
  { label: 'Search an Item', action: 'MENU_SEARCH_ITEM' },
  { label: 'Cheapest Items', action: 'MENU_CHEAPEST' },
]

export function formatPrice(price) {
  const textPrice = String(price ?? '').trim()
  if (!textPrice || textPrice === '0' || textPrice === '0.00') return ''
  return `₹${textPrice.replace(/\.00(?=-|$)/g, '')}`
}

function priceValue(item) { const m = String(item?.price ?? '').match(/\d+(?:\.\d+)?/); return m && Number(m[0]) > 0 ? Number(m[0]) : Infinity } async function logFallback(queryText) {
  try {
    const cleaned = String(queryText || '').trim()
    if (!cleaned) return
    await supabase.from('fallback_logs').insert([{ query_text: cleaned }])
  } catch (err) {
    console.error('Failed to log fallback query:', err)
  }
}

export function parseItemNumberInput(input) {
  const trimmed = String(input || '').trim()
  // Matches: "2.3", "item 2.3", "#2.3", "3.8.2", "item 3.8.2"
  const match = trimmed.match(/^(?:item\s*#?|#)?(\d+)\.(\d+)(?:\.(\d+))?$/i)
  if (!match) return { matched: false }

  const stallNumber = Number(match[1])
  const itemPosition = Number(match[2])
  const subItemPosition = match[3] ? Number(match[3]) : null

  return {
    matched: true,
    stallNumber,
    itemPosition,
    subItemPosition,
    inRange: stallNumber >= 1 && stallNumber <= 15,
  }
}

export function parseStallNumberInput(input) {
  const trimmed = String(input || '').trim()
  // Matches: "33", "#33", "stall 33", "stall33", "stall no 33", "stall no. 33", "stall #33"
  const match = trimmed.match(/^(?:stall(?:\s*(?:no\.?|number|#))?\s*|#)?(\d+)$/i)
  if (!match) return { matched: false, value: null, inRange: false }

  const num = Number(match[1])
  return {
    matched: true,
    value: num,
    inRange: num >= 1 && num <= 15,
  }
}

function buildStallDetailResponse(stall, items, options = {}) {
  const { highlightedItemNumber = null, customText = null } = options
  const quickReplies = [{ label: 'Back to Stall List', action: 'BACK_TO_STALL_LIST' }]

  if (stall.stall_number < 15) {
    quickReplies.push({
      label: 'Next Stall',
      action: 'NAV_STALL',
      payload: { stallNumber: stall.stall_number + 1 },
    })
  }

  if (stall.stall_number > 1) {
    quickReplies.push({
      label: 'Previous Stall',
      action: 'NAV_STALL',
      payload: { stallNumber: stall.stall_number - 1 },
    })
  }

  quickReplies.push(
    { label: 'Search an Item', action: 'MENU_SEARCH_ITEM' },
    { label: 'Cheapest Items', action: 'MENU_CHEAPEST' }
  )

  return {
    text:
      customText ||
      `Here are the details for Stall #${stall.stall_number} (${stall.department_name}):`,
    card: {
      type: 'stall',
      stall,
      items: items || [],
      highlightedItemNumber,
    },
    nextState: BOT_STATES.MAIN_MENU,
    quickReplies,
  }
}

export async function fetchStallWithItems(stallNumber) {
  const { data: stall, error: stallError } = await supabase
    .from('stalls')
    .select('id, stall_number, department_name, tagline, description, location')
    .eq('stall_number', stallNumber)
    .maybeSingle()

  if (stallError) throw stallError
  if (!stall) return null

  const { data: items, error: itemsError } = await supabase
    .from('items')
    .select('id, stall_id, item_name, short_description, price, is_available')
    .eq('stall_id', stall.id)
    .order('id', { ascending: true })

  if (itemsError) throw itemsError
  return { stall, items: items || [] }
}

async function attachItemDisplayNumbers(items) {
  if (!items || items.length === 0) return items
  const stallIds = [...new Set(items.map((i) => i.stall_id).filter(Boolean))]
  if (stallIds.length === 0) return items

  const { data: allStallItems } = await supabase
    .from('items')
    .select('id, stall_id, price')
    .in('stall_id', stallIds)
    .order('id', { ascending: true })

  if (!allStallItems) return items

  const posByItemId = new Map()
  const counters = new Map()
  allStallItems.forEach((row) => {
    const next = (counters.get(row.stall_id) || 0) + 1
    counters.set(row.stall_id, next)
    posByItemId.set(row.id, next)
  })

  return items.map((item) => {
    const pos = posByItemId.get(item.id)
    const stallNum = item.stalls?.stall_number
    return {
      ...item,
      displayNumber: stallNum && pos ? `${stallNum}.${pos}` : null,
    }
  })
}

async function handleCheapestItems() {
  const { data: items, error } = await supabase
    .from('items')
    .select(
      `
      id,
      stall_id,
      item_name,
      short_description,
      price,
      is_available,
      stalls (
        stall_number,
        department_name
      )
    `
    )
    .eq('is_available', true)
    .order('id', { ascending: true })
    .limit(100)

  if (error) throw error

  if (!items || items.length === 0) {
    return {
      text: 'No available items are currently listed.',
      nextState: BOT_STATES.MAIN_MENU,
      quickReplies: MAIN_MENU_REPLIES,
    }
  }

  const cheapestItems = [...items].filter((item) => Number.isFinite(priceValue(item))).sort((a, b) => priceValue(a) - priceValue(b)).slice(0, 8); const numberedItems = await attachItemDisplayNumbers(cheapestItems)

  const uniqueStalls = new Map()
  numberedItems.forEach((item) => {
    const stall = item.stalls
    if (stall && !uniqueStalls.has(stall.stall_number) && uniqueStalls.size < 3) {
      uniqueStalls.set(stall.stall_number, stall.department_name)
    }
  })

  const stallButtons = Array.from(uniqueStalls.entries()).map(([num, dept]) => ({
    label: `Stall #${num} (${dept})`,
    action: 'SELECT_STALL',
    payload: { stallNumber: num },
  }))

  return {
    text: 'Here are the cheapest available items right now:',
    card: {
      type: 'items_list',
      title: 'Cheapest Available Items',
      items: numberedItems,
    },
    nextState: BOT_STATES.MAIN_MENU,
    quickReplies: [
      { label: 'Back to Stall List', action: 'BACK_TO_STALL_LIST' },
      ...stallButtons,
      { label: 'Search an Item', action: 'MENU_SEARCH_ITEM' },
    ],
  }
}

async function handleKeywordSearch(rawQuery) {
  const query = rawQuery.trim()
  if (!query) {
    return {
      text: 'Please type a stall number (1–50), department name, or item name.',
      nextState: BOT_STATES.MAIN_MENU,
      quickReplies: MAIN_MENU_REPLIES,
    }
  }

  // 0. Check item number patterns ("2.3", "item 2.3", "3.8.2")
  const itemParsed = parseItemNumberInput(query)
  if (itemParsed.matched) {
    if (!itemParsed.inRange) {
      return {
        text: INVALID_STALL_RANGE_MESSAGE,
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: MAIN_MENU_REPLIES,
      }
    }

    const result = await fetchStallWithItems(itemParsed.stallNumber)
    if (!result) {
      return {
        text: `Stall #${itemParsed.stallNumber} has not been added to today's directory yet.`,
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: MAIN_MENU_REPLIES,
      }
    }

    const targetItem = result.items[itemParsed.itemPosition - 1]
    if (!targetItem) {
      return {
        text: `Item ${itemParsed.stallNumber}.${itemParsed.itemPosition} was not found in Stall #${itemParsed.stallNumber} (${result.stall.department_name}).`,
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: [
          {
            label: `Open Stall #${itemParsed.stallNumber}`,
            action: 'SELECT_STALL',
            payload: { stallNumber: itemParsed.stallNumber },
          },
          ...MAIN_MENU_REPLIES,
        ],
      }
    }

    const highlightKey = itemParsed.subItemPosition
      ? `${itemParsed.stallNumber}.${itemParsed.itemPosition}.${itemParsed.subItemPosition}`
      : `${itemParsed.stallNumber}.${itemParsed.itemPosition}`

    return buildStallDetailResponse(result.stall, result.items, {
      highlightedItemNumber: highlightKey,
      customText: `Showing item ${highlightKey} in Stall #${result.stall.stall_number} (${result.stall.department_name}):`,
    })
  }

  // 1. Check stall number patterns ("33", "stall 33", "stall no. 33", "stall33")
  const parsed = parseStallNumberInput(query)
  if (parsed.matched) {
    if (!parsed.inRange) {
      return {
        text: INVALID_STALL_RANGE_MESSAGE,
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: MAIN_MENU_REPLIES,
      }
    }

    const result = await fetchStallWithItems(parsed.value)
    if (result) {
      return buildStallDetailResponse(result.stall, result.items)
    }

    return {
      text: `Stall #${parsed.value} has not been added to today's directory yet. Try another stall number (1–50) or return to the Stall List.`,
      nextState: BOT_STATES.MAIN_MENU,
      quickReplies: MAIN_MENU_REPLIES,
    }
  }

  // 2. Search stalls by department_name or tagline
  const pattern = `%${query}%`
  const { data: matchedStalls, error: stallErr } = await supabase
    .from('stalls')
    .select('id, stall_number, department_name, tagline, description, location')
    .or(`department_name.ilike.${pattern},tagline.ilike.${pattern}`)
    .order('stall_number', { ascending: true })
    .limit(100)

  if (stallErr) throw stallErr

  // 3. Search items by item_name or short_description
  const { data: matchedItems, error: itemErr } = await supabase
    .from('items')
    .select(
      `
      id,
      stall_id,
      item_name,
      short_description,
      price,
      is_available,
      stalls (
        stall_number,
        department_name,
        location
      )
    `
    )
    .or(`item_name.ilike.${pattern},short_description.ilike.${pattern}`)
    .order('id', { ascending: true })
    .limit(10)

  if (itemErr) throw itemErr

  const numberedMatchedItems = await attachItemDisplayNumbers(matchedItems || [])

  const hasStalls = matchedStalls && matchedStalls.length > 0
  const hasItems = numberedMatchedItems.length > 0

  if (!hasStalls && !hasItems) {
    await logFallback(query)
    return {
      text: FALLBACK_MESSAGE,
      nextState: BOT_STATES.MAIN_MENU,
      quickReplies: MAIN_MENU_REPLIES,
    }
  }

  // If exactly one stall matched and no separate item matches, open it directly
  if (hasStalls && matchedStalls.length === 1 && !hasItems) {
    const result = await fetchStallWithItems(matchedStalls[0].stall_number)
    if (result) return buildStallDetailResponse(result.stall, result.items)
  }

  const quickReplies = [{ label: 'Back to Stall List', action: 'BACK_TO_STALL_LIST' }]
  const addedStalls = new Set()

  if (hasItems) {
    numberedMatchedItems.forEach((item) => {
      const stall = item.stalls
      if (stall && !addedStalls.has(stall.stall_number) && quickReplies.length < 5) {
        addedStalls.add(stall.stall_number)
        quickReplies.push({
          label: `Stall #${stall.stall_number} (${stall.department_name})`,
          action: 'SELECT_STALL',
          payload: { stallNumber: stall.stall_number },
        })
      }
    })
  }

  if (hasStalls) {
    matchedStalls.forEach((s) => {
      if (!addedStalls.has(s.stall_number) && quickReplies.length < 6) {
        addedStalls.add(s.stall_number)
        quickReplies.push({
          label: `Stall #${s.stall_number} (${s.department_name})`,
          action: 'SELECT_STALL',
          payload: { stallNumber: s.stall_number },
        })
      }
    })
  }

  quickReplies.push({ label: 'Cheapest Items', action: 'MENU_CHEAPEST' })

  return {
    text: `Search results for "${query}":`,
    card: {
      type: 'search_results',
      query,
      items: numberedMatchedItems,
      stalls: matchedStalls || [],
    },
    nextState: BOT_STATES.MAIN_MENU,
    quickReplies,
  }
}

export async function processQuickReply(reply) {
  const { action, payload = {} } = reply

  switch (action) {
    case 'SELECT_STALL':
    case 'NAV_STALL': {
      const num = Number(payload.stallNumber)
      if (num < 1 || num > 15) {
        return {
          text: INVALID_STALL_RANGE_MESSAGE,
          nextState: BOT_STATES.MAIN_MENU,
          quickReplies: MAIN_MENU_REPLIES,
        }
      }
      const result = await fetchStallWithItems(num)
      if (!result) {
        return {
          text: `Stall #${num} is not in the directory yet. Tap "Back to Stall List" or try another stall number (1–15).`,
          nextState: BOT_STATES.MAIN_MENU,
          quickReplies: MAIN_MENU_REPLIES,
        }
      }
      return buildStallDetailResponse(result.stall, result.items)
    }

    case 'MENU_FIND_STALL':
      return {
        text: 'Type a stall number from 1 to 15 (for example: stall 8, 8, or stall no. 8).',
        nextState: BOT_STATES.AWAITING_STALL_NUMBER,
        quickReplies: [
          { label: 'Back to Stall List', action: 'BACK_TO_STALL_LIST' },
          { label: 'Cheapest Items', action: 'MENU_CHEAPEST' },
        ],
      }

    case 'MENU_SEARCH_ITEM':
      return {
        text: 'Type the name of the item you are looking for (for example: Coffee, Arduino, Tote Bag).',
        nextState: BOT_STATES.AWAITING_ITEM_SEARCH,
        quickReplies: [
          { label: 'Back to Stall List', action: 'BACK_TO_STALL_LIST' },
          { label: 'Cheapest Items', action: 'MENU_CHEAPEST' },
        ],
      }

    case 'MENU_CHEAPEST':
      return await handleCheapestItems()

    default:
      return {
        text: "Today's event has 15 stalls (1–15). Type a stall number, department, or item name, or go back to the Stall List.",
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: MAIN_MENU_REPLIES,
      }
  }
}

export async function processUserMessage(rawText, currentState = BOT_STATES.MAIN_MENU) {
  const text = rawText.trim()
  const lower = text.toLowerCase()

  if (/^(menu|home|start|help|hi|hello|hey|back)$/i.test(lower)) {
    return {
      text: "Today's event has 15 stalls (1–15). Type a stall number (for example: stall 8), department, or item name.",
      nextState: BOT_STATES.MAIN_MENU,
      quickReplies: MAIN_MENU_REPLIES,
    }
  }

  if (currentState === BOT_STATES.AWAITING_STALL_NUMBER) {
    const parsed = parseStallNumberInput(text)
    if (!parsed.matched) {
      await logFallback(text)
      return {
        text: FALLBACK_MESSAGE,
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: MAIN_MENU_REPLIES,
      }
    }
    if (!parsed.inRange) {
      return {
        text: INVALID_STALL_RANGE_MESSAGE,
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: MAIN_MENU_REPLIES,
      }
    }
    const result = await fetchStallWithItems(parsed.value)
    if (!result) {
      return {
        text: `Stall #${parsed.value} has not been added to today's directory yet. Try another stall number (1–50) or tap "Back to Stall List".`,
        nextState: BOT_STATES.MAIN_MENU,
        quickReplies: MAIN_MENU_REPLIES,
      }
    }
    return buildStallDetailResponse(result.stall, result.items)
  }

  return await handleKeywordSearch(text)
}
