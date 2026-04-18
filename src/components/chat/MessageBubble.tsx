import { type ChatMessage } from '../../store/chatStore'

export default function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-terraria-accent flex items-center justify-center text-terraria-bg text-xs font-bold mr-2 mt-1 shrink-0">
          T
        </div>
      )}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-terraria-accent text-terraria-bg rounded-tr-sm font-medium'
            : message.isError
            ? 'bg-terraria-red/20 border border-terraria-red/40 text-terraria-red rounded-tl-sm'
            : 'bg-terraria-surface border border-terraria-border text-terraria-text rounded-tl-sm'
        }`}
      >
        {message.content || (message.isStreaming ? '' : '…')}
        {message.isStreaming && (
          <span className="inline-block w-1.5 h-4 bg-terraria-accent ml-0.5 animate-pulse align-middle" />
        )}
      </div>
    </div>
  )
}
