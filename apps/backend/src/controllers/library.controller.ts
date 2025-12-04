import { Request, Response } from "express"
import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

export async function listFiles(req: Request, res: Response) {
  const files = await prisma.file.findMany()
  res.json(files)
}

export async function uploadFile(req: Request, res: Response) {
  const file = await prisma.file.create({
    data: {
      name: req.file?.originalname || "",
      path: req.file?.path || "",
      size: req.file?.size || 0
    }
  })
  res.json(file)
}
