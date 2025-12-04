import { openai } from '../../lib/openai'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export async function generateRfpDraft(payload: { title: string; brief?: string }) {
  const prompt = `Write a detailed RFP titled "${payload.title}". Include goals, requirements, timeline, evaluation criteria. Brief: ${payload.brief || 'N/A'}`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: 'You are an expert technical writer for enterprise RFPs.' }, { role: 'user', content: prompt }],
    max_tokens: 1200
  })

  const text = completion.choices?.[0]?.message?.content ?? ''
  const rfp = await prisma.rfp.create({
    data: { title: payload.title, description: text }
  })
  return rfp
}
