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

      const stream = await openrouterClient.chat.completions.create({
        model: CHAT_MODEL,
        stream: true,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...history,
        ],
      })

      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content ?? ''
        if (delta) appendToken(assistantMsgId, delta)
      }

      finaliseMessage(assistantMsgId)
    } catch (err) {
      console.error('Chat error:', err)
      const msg = err instanceof Error ? err.message : String(err)
      setError(assistantMsgId, `Error: ${msg}`)
    } finally {
      setStreaming(false)
    }
  }, [isStreaming, addMessage, appendToken, finaliseMessage, setError, setStreaming])

  return { messages, isStreaming, sendMessage }
}
