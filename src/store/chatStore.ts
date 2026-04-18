import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  isStreaming?: boolean
  isError?: boolean
}

interface ChatState {
  messages: ChatMessage[]
  isStreaming: boolean
  addMessage: (msg: ChatMessage) => void
  appendToken: (id: string, token: string) => void
  finaliseMessage: (id: string) => void
  setError: (id: string, message?: string) => void
  setStreaming: (val: boolean) => void
  clearHistory: () => void
}

const MAX_MESSAGES = 50

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [],
      isStreaming: false,

      addMessage: (msg) =>
        set((state) => ({
          messages: [...state.messages, msg].slice(-MAX_MESSAGES),
        })),

      appendToken: (id, token) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, content: m.content + token } : m
          ),
        })),

      finaliseMessage: (id) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, isStreaming: false } : m
          ),
        })),

      setError: (id, message = 'Something went wrong. Please try again.') =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, isStreaming: false, isError: true, content: message } : m
          ),
        })),

      setStreaming: (val) => set({ isStreaming: val }),

      clearHistory: () => set({ messages: [] }),
    }),
    {
      name: 'terraria-chat-history',
      partialize: (state) => ({ messages: state.messages }),
    }
  )
)
