import OpenAI from 'openai'

export const openrouterClient = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY ?? '',
  dangerouslyAllowBrowser: true,
  defaultHeaders: {
    'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : '',
    'X-Title': 'Terraria Guide',
  },
})

// Free model — no credits needed
export const CHAT_MODEL = 'google/gemma-3-27b-it:free'
// Other free options if this one is rate-limited:
// export const CHAT_MODEL = 'deepseek/deepseek-chat:free'
// export const CHAT_MODEL = 'meta-llama/llama-3.3-70b-instruct:free'
// Paid options (cheap — fractions of a cent per message, much more reliable):
// export const CHAT_MODEL = 'google/gemini-2.0-flash-001'
// export const CHAT_MODEL = 'google/gemini-2.5-pro'
