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

// Free tier model — works with any OpenRouter key, no credits needed
export const CHAT_MODEL = 'google/gemini-2.0-flash-exp:free'
// Upgrade options (require OpenRouter credits):
// export const CHAT_MODEL = 'google/gemini-2.5-pro'
// export const CHAT_MODEL = 'anthropic/claude-opus-4'
