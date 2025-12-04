import { Request, Response } from 'express'
import * as rfpGenerator from '../services/ai/rfpGenerator.service'
import * as embeddingsService from '../services/ai/embeddings.service'
import * as compareEngine from '../services/ai/compareEngine.service'
import { openai } from '../lib/openai'

export async function generateRfp(req: Request, res: Response) {
  try {
    const { title, brief } = req.body
    const r = await rfpGenerator.generateRfpDraft({ title, brief })
    res.json(r)
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}

export async function generateAnswer(req: Request, res: Response) {
  try {
    const { prompt } = req.body
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: 'You are a helpful assistant for RFP answers.' }, { role: 'user', content: prompt }],
      max_tokens: 800
    })
    const answer = completion.choices?.[0]?.message?.content ?? ''
    res.json({ answer })
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}

export async function createEmbedding(req: Request, res: Response) {
  try {
    const { recordId, text } = req.body
    const result = await embeddingsService.createEmbedding(recordId, text)
    res.json(result)
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}

export async function semanticSearch(req: Request, res: Response) {
  try {
    const q = String(req.query.q || '')
    const results = await embeddingsService.semanticSearch(q)
    res.json(results)
  } catch (err: any) {
    res.status(500).send(err.message)
  }
}
