import { useEffect, useRef } from 'react'
import { useStreamingChat } from '../../hooks/useStreamingChat'
import { useChatStore } from '../../store/chatStore'
import { CHAT_MODEL } from '../../lib/openrouter'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput'

export default function ChatWindow() {
  const { messages, isStreaming, sendMessage } = useStreamingChat()
  const clearHistory = useChatStore((s) => s.clearHistory)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const hasKey = !!import.meta.env.VITE_OPENROUTER_API_KEY

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-terraria-border">
        <div>
          <h2 className="font-pixel text-terraria-accent text-xs">Terraria Expert</h2>
          <p className="text-terraria-muted text-xs mt-0.5">Powered by {CHAT_MODEL} via OpenRouter</p>
        </div>
        {messages.length > 0 && (
          <button
            onClick={clearHistory}
            className="text-terraria-muted hover:text-terraria-red text-xs transition-colors"
          >
            Clear chat
          </button>
        )}
      </div>

      {/* No API key warning */}
      {!hasKey && (
        <div className="mx-4 mt-3 p-3 bg-yellow-900/20 border border-yellow-600/40 rounded-lg text-sm">
          <p className="text-yellow-300 font-semibold mb-1">⚠️ API Key Required</p>
          <p className="text-terraria-muted">Create a <code className="bg-terraria-panel px-1 rounded">.env</code> file in the project root and add:</p>
          <code className="block mt-1 bg-terraria-panel px-2 py-1 rounded text-xs text-terraria-text">VITE_OPENROUTER_API_KEY=your_key_here</code>
          <p className="text-terraria-muted text-xs mt-1">Get a free key at openrouter.ai</p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-3 py-8">
            <span className="text-5xl">🗡️</span>
            <h3 className="font-pixel text-terraria-accent text-xs leading-loose">Ask the Expert</h3>
            <p className="text-terraria-muted text-sm max-w-xs">
              Ask any Terraria question — bosses, crafting, biomes, builds, class advice, or anything else.
            </p>
            <div className="text-xs text-terraria-muted bg-terraria-panel border border-terraria-border rounded-lg px-3 py-2">
              Chat history is saved in your browser
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            <div ref={bottomRef} />
          </>
        )}
      </div>

      {/* Input */}
      <ChatInput onSend={sendMessage} disabled={isStreaming || !hasKey} />
    </div>
  )
}
