import { useCallback } from 'react'
import { useChatStore } from '../store/chatStore'
import { openrouterClient, CHAT_MODEL } from '../lib/openrouter'
import { SYSTEM_PROMPT } from '../lib/systemPrompt'

export function useStreamingChat() {
  const { messages, isStreaming, addMessage, appendToken, finaliseMessage, setError, setStreaming } = useChatStore()

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isStreaming) return

    if (!navigator.onLine) {
      const offlineId = crypto.randomUUID()
      addMessage({ id: offlineId, role: 'assistant', content: "You're offline. The Expert chat requires an internet connection. Explore the guide sections while you wait!", isError: true })
      return
    }

    const userMsgId = crypto.randomUUID()
    addMessage({ id: userMsgId, role: 'user', content: text.trim() })

    const assistantMsgId = crypto.randomUUID()
    addMessage({ id: assistantMsgId, role: 'assistant', content: '', isStreaming: true })
    setStreaming(true)

    try {
      const history = useChatStore.getState().messages
        .filter((m) => !m.isStreaming && !m.isError && m.id !== assistantMsgId)
        .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }))

      const payload = {
        model: CHAT_MODEL,
        stream: true as const,
        messages: [
          { role: 'system' as const, content: SYSTEM_PROMPT },
          ...history,
        ],
      }

      // Retry up to 2 times on 429 rate-limit errors
      let stream
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          stream = await openrouterClient.chat.completions.create(payload)
          break
        } catch (err) {
          const is429 = err instanceof Error && err.message.includes('429')
          if (is429 && attempt < 2) {
            await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)))
            continue
          }
          throw err
        }
      }

      for await (const chunk of stream!) {
        const delta = chunk.choices[0]?.delta?.content ?? ''
        if (delta) appendToken(assistantMsgId, delta)
      }

      finaliseMessage(assistantMsgId)
    } catch (err) {
      console.error('Chat error:', err)
      const msg = err instanceof Error ? err.message : String(err)
      const friendly = msg.includes('429')
        ? 'The free model is busy right now — wait a moment and try again.'
        : `Error: ${msg}`
      setError(assistantMsgId, friendly)
    } finally {
      setStreaming(false)
    }
  }, [isStreaming, addMessage, appendToken, finaliseMessage, setError, setStreaming])

  return { messages, isStreaming, sendMessage }
}
