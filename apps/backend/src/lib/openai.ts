import dotenv from 'dotenv'
dotenv.config()
import OpenAI from 'openai'

const key = process.env.OPENAI_API_KEY
if (!key) {
  console.warn('OPENAI_API_KEY not set — AI endpoints will fail until configured.')
}

export const openai = new OpenAI({ apiKey: key })
