
import fs from 'fs'
import path from 'path'

export async function extractTextFromFile(filepath: string): Promise<string> {
  const ext = path.extname(filepath).toLowerCase()
  const buffer = fs.readFileSync(filepath)
  if (ext === '.txt') return buffer.toString('utf-8')
  // TODO: integrate pdf-parse, mammoth, tesseract for images
  return buffer.toString('utf-8', 0, Math.min(buffer.length, 20000))
}
