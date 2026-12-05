import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import ChatHeader from './components/ChatHeader'
import ChatWindow from './components/ChatWindow'
import StallList from './components/StallList'
import WelcomeScreen from './components/WelcomeScreen'
import {
  BOT_STATES,
  MAIN_MENU_REPLIES,
  processQuickReply,
  processUserMessage,
} from './utils/chatbotEngine'
import './index.css'

const SCREENS = {
  WELCOME: 'WELCOME',
  STALL_LIST: 'STALL_LIST',
  CHAT: 'CHAT',
}

function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function createInitialMessages() {
  return [
    {
      id: `bot-init-${Date.now()}`,
      sender: 'bot',
      text: "Today's event has 50 stalls (1–50). Type a stall number (for example: stall 33), department, or item name.",
      timestamp: formatTime(),
    },
  ]
}

const PLACEHOLDER_BY_STATE = {
  [BOT_STATES.MAIN_MENU]: 'Type stall # (e.g. stall 33), department, or item...',
  [BOT_STATES.AWAITING_STALL_NUMBER]: 'Enter stall number (1–50)...',
  [BOT_STATES.AWAITING_ITEM_SEARCH]: 'Enter item name (e.g. Coffee, Arduino)...',
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME)
  const [messages, setMessages] = useState(createInitialMessages)
  const [quickReplies, setQuickReplies] = useState(MAIN_MENU_REPLIES)
  const [botState, setBotState] = useState(BOT_STATES.MAIN_MENU)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleWelcomeComplete = useCallback(() => {
    setScreen((prev) => (prev === SCREENS.WELCOME ? SCREENS.STALL_LIST : prev))
  }, [])

  const appendUserMessage = (text) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        sender: 'user',
        text,
        timestamp: formatTime(),
      },
    ])
  }

  const appendBotResponse = (response) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        sender: 'bot',
        text: response.text,
        card: response.card || null,
        timestamp: formatTime(),
      },
    ])
  }

  const runBotTurn = async (userLabel, engineCall) => {
    if (isTyping) return

    appendUserMessage(userLabel)
    setQuickReplies([])
    setIsTyping(true)

    try {
      const [response] = await Promise.all([
        engineCall(),
        new Promise((resolve) => setTimeout(resolve, 320)),
      ])
      appendBotResponse(response)
      setBotState(response.nextState || BOT_STATES.MAIN_MENU)
      setQuickReplies(response.quickReplies || MAIN_MENU_REPLIES)
    } catch (err) {
      console.error('Chatbot error:', err)
      appendBotResponse({
        text: 'Sorry, I had trouble reaching the stall directory. Please check your connection and try again.',
      })
      setBotState(BOT_STATES.MAIN_MENU)
      setQuickReplies(MAIN_MENU_REPLIES)
    } finally {
      setIsTyping(false)
    }
  }

  const handleSelectStallFromList = (stall) => {
    setScreen(SCREENS.CHAT)
    runBotTurn(`Stall #${stall.stall_number}`, () =>
      processQuickReply({
        action: 'SELECT_STALL',
        payload: { stallNumber: stall.stall_number },
      })
    )
  }

  const handleOpenChatFromList = () => {
    setScreen(SCREENS.CHAT)
  }

  const handleQuickReplySelect = (reply) => {
    if (reply.action === 'BACK_TO_STALL_LIST') {
      setScreen(SCREENS.STALL_LIST)
      return
    }
    runBotTurn(reply.label, () => processQuickReply(reply))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed || isTyping) return
    setInputValue('')
    runBotTurn(trimmed, () => processUserMessage(trimmed, botState))
  }

  const handleReset = () => {
    setIsTyping(false)
    setInputValue('')
    setBotState(BOT_STATES.MAIN_MENU)
    setMessages(createInitialMessages())
    setQuickReplies(MAIN_MENU_REPLIES)
    setScreen(SCREENS.STALL_LIST)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="chat-container">
          {screen !== SCREENS.WELCOME && <ChatHeader onReset={handleReset} />}

          <AnimatePresence mode="wait">
            {screen === SCREENS.WELCOME && (
              <WelcomeScreen key="welcome" onComplete={handleWelcomeComplete} />
            )}

            {screen === SCREENS.STALL_LIST && (
              <StallList
                key="stall-list"
                onSelectStall={handleSelectStallFromList}
                onOpenChat={handleOpenChatFromList}
              />
            )}

            {screen === SCREENS.CHAT && (
              <ChatWindow
                key="chat-window"
                messages={messages}
                quickReplies={quickReplies}
                isTyping={isTyping}
                inputValue={inputValue}
                onInputChange={setInputValue}
                onSubmit={handleSubmit}
                onQuickReplySelect={handleQuickReplySelect}
                placeholder={PLACEHOLDER_BY_STATE[botState]}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  )
}
