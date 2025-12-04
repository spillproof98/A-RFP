import { openai } from '../../lib/openai'
import { supabaseAdmin } from '../../lib/supabase'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export async function createEmbedding(recordId: string, text: string) {
  // create embedding with OpenAI
  const emb = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text
  })
  const vector = emb.data[0].embedding
  // store in prisma db as JSON in Embedding model
  const db = await prisma.embedding.create({
    data: { recordId, text, vector: { vector } }
  })
  // If you want to push to Supabase vector table, do that here
  await supabaseAdmin.from('embeddings').insert([{ record_id: recordId, text, embedding: vector }])
  return db
}

export async function semanticSearch(query: string, limit = 6) {
  // generate embedding for query
  const qEmb = await openai.embeddings.create({ model: 'text-embedding-3-small', input: query })
  const qVec = qEmb.data[0].embedding

  // Very basic approach: use Supabase pgvector similarity (if enabled).
  const { data, error } = await supabaseAdmin.rpc('match_embeddings', { query_embedding: qVec, match_count: limit })
  // Fallback: query Prisma and compute cosine in app (not implemented here)

  if (error) {
    // fallback: return empty list
    return []
  }
  return data
}
