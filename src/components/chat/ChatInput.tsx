import { useState, useRef, type KeyboardEvent } from 'react'

interface ChatInputProps {
  onSend: (text: string) => void
  disabled: boolean
}

const suggestions = [
  'How do I beat the Eye of Cthulhu?',
  'What armour should I craft first?',
  'How do I find Life Crystals?',
  'What class should I play?',
]

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const submit = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }

  return (
    <div className="border-t border-terraria-border bg-terraria-surface p-3 space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => { setValue(s); textareaRef.current?.focus() }}
            disabled={disabled}
            className="text-xs bg-terraria-panel border border-terraria-border text-terraria-muted hover:text-terraria-accent hover:border-terraria-accent rounded-full px-2.5 py-1 transition-colors disabled:opacity-40"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          disabled={disabled}
          placeholder="Ask anything about Terraria…"
          rows={1}
          className="flex-1 bg-terraria-panel border border-terraria-border rounded-xl px-3 py-2 text-sm text-terraria-text placeholder-terraria-muted resize-none focus:outline-none focus:border-terraria-accent transition-colors disabled:opacity-60"
        />
        <button
          onClick={submit}
          disabled={disabled || !value.trim()}
          className="bg-terraria-accent hover:bg-terraria-accent-dim text-terraria-bg rounded-xl p-2.5 transition-colors disabled:opacity-40 shrink-0"
          aria-label="Send"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <p className="text-terraria-muted text-xs text-center">Enter to send · Shift+Enter for new line · Powered by OpenRouter</p>
    </div>
  )
}
