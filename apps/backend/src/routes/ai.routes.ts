import express from 'express'
import { generateRfp, generateAnswer, createEmbedding, semanticSearch } from '../controllers/ai.controller'

const router = express.Router()

router.post('/generate', generateRfp) 
router.post('/generate-answer', generateAnswer)   
router.post('/embeddings', createEmbedding)     
router.get('/search', semanticSearch)               

export default router
