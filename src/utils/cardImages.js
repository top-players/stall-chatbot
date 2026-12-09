// Mapping of stall names (and Customer Care subheadings) to local compressed images in /public/images/cards/
// Supports exact match, stall keyword fallback (for future stalls), and optional stall image_url.

const EXACT_IMAGE_MAP = {
  'bank and cash counter': '/images/cards/bank-cash-counter.jpg',
  'customer care': '/images/cards/customer-care.jpg',
  'tour guide': '/images/cards/tour-guide.jpg',
  'lost and found': '/images/cards/lost-and-found.jpg',
  'stall mitra': '/images/cards/stall-mitra.jpg',
  stallmitra: '/images/cards/stall-mitra.jpg',
  'karigar bazaar': '/images/cards/karigar-bazaar.jpg',
  'karigar bazar': '/images/cards/karigar-bazaar.jpg',
  choreography: '/images/cards/choreography.jpg',
  'body and beauty art': '/images/cards/body-beauty-art.jpg',
  'khel khilona gaming zone': '/images/cards/gaming-zone.jpg',
  'health and wellness': '/images/cards/health-wellness.jpg',
  puppetry: '/images/cards/puppetry.jpg',
  'chitkara lala photo and selfie studio': '/images/cards/photo-studio.jpg',
  'sanjeev vatika, ayush vatika, posh vatika': '/images/cards/vatika-garden.jpg',
  'elementary skills': '/images/cards/elementary-skills.jpg',
  supermarket: '/images/cards/supermarket.jpg',
  'food court': '/images/cards/food-court.jpg',
  'music concert': '/images/cards/music-concert.jpg',
  calligraphy: '/images/cards/calligraphy.jpg',
}

const STALL_KEYWORD_RULES = [
  { pattern: /\b(bank|cash|atm|upi|payment|counter)\b/i, src: '/images/cards/bank-cash-counter.jpg' },
  { pattern: /\b(customer\s*care|help\s*desk|support)\b/i, src: '/images/cards/customer-care.jpg' },
  { pattern: /\b(tour|guide|map)\b/i, src: '/images/cards/tour-guide.jpg' },
  { pattern: /\b(lost|found)\b/i, src: '/images/cards/lost-and-found.jpg' },
  { pattern: /\b(stall\s*mitra|stallmitra|chatbot)\b/i, src: '/images/cards/stall-mitra.jpg' },
  { pattern: /\b(karigar|bazaar|bazar|handicraft|craft|artisan)\b/i, src: '/images/cards/karigar-bazaar.jpg' },
  { pattern: /\b(choreography|dance)\b/i, src: '/images/cards/choreography.jpg' },
  { pattern: /\b(beauty|mehndi|henna|body\s*art)\b/i, src: '/images/cards/body-beauty-art.jpg' },
  { pattern: /\b(game|gaming|khel|khilona|arcade)\b/i, src: '/images/cards/gaming-zone.jpg' },
  { pattern: /\b(health|wellness|yoga|fitness)\b/i, src: '/images/cards/health-wellness.jpg' },
  { pattern: /\b(puppet|puppetry)\b/i, src: '/images/cards/puppetry.jpg' },
  { pattern: /\b(photo|selfie|studio|camera)\b/i, src: '/images/cards/photo-studio.jpg' },
  { pattern: /\b(vatika|plant|garden|ayush|posh|sanjeev)\b/i, src: '/images/cards/vatika-garden.jpg' },
  { pattern: /\b(skill|skills|electric|elementary)\b/i, src: '/images/cards/elementary-skills.jpg' },
  { pattern: /\b(supermarket|grocery|mart)\b/i, src: '/images/cards/supermarket.jpg' },
  { pattern: /\b(food|snack|chai|chaat|court)\b/i, src: '/images/cards/food-court.jpg' },
  { pattern: /\b(music|concert|band)\b/i, src: '/images/cards/music-concert.jpg' },
  { pattern: /\b(calligraphy|art)\b/i, src: '/images/cards/calligraphy.jpg' },
]

export function getCardImage(name, explicitImageUrl = null) {
  const cleanName = String(name || '').trim()

  if (explicitImageUrl) {
    return {
      src: explicitImageUrl,
      alt: cleanName || 'Event stall',
      isPlaceholder: false,
      initial: cleanName.charAt(0).toUpperCase() || 'S',
    }
  }

  const lower = cleanName.toLowerCase()
  if (EXACT_IMAGE_MAP[lower]) {
    return {
      src: EXACT_IMAGE_MAP[lower],
      alt: cleanName,
      isPlaceholder: false,
      initial: cleanName.charAt(0).toUpperCase() || 'S',
    }
  }

  for (const rule of STALL_KEYWORD_RULES) {
    if (rule.pattern.test(cleanName)) {
      return {
        src: rule.src,
        alt: cleanName,
        isPlaceholder: false,
        initial: cleanName.charAt(0).toUpperCase() || 'S',
      }
    }
  }

  return {
    src: null,
    alt: cleanName || 'Event stall',
    isPlaceholder: true,
    initial: cleanName.charAt(0).toUpperCase() || 'S',
  }
}
