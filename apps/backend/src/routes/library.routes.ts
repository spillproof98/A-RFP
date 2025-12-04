import { Router } from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {
  const { rfpId } = req.body;

  if (!req.file) return res.status(400).send("No file uploaded");
  if (!rfpId) return res.status(400).send("Missing rfpId");

  const saved = await prisma.libraryFile.create({
    data: {
      filename: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: req.file.filename,
      tags: [],
      rfpId 
    },
  });

  res.json({
    id: saved.id,
    filename: saved.filename,
    size: saved.size,
    previewUrl: `/uploads/${saved.path}`,
    downloadUrl: `/uploads/${saved.path}`,
    tags: saved.tags,
  });
});

router.get("/files", async (req, res) => {
  const files = await prisma.libraryFile.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.json(
    files.map((f:any) => ({
      id: f.id,
      filename: f.filename,
      size: f.size,
      previewUrl: `/uploads/${f.path}`,
      downloadUrl: `/uploads/${f.path}`,
      tags: f.tags,
    }))
  );
});

router.post("/tags/:id", async (req, res) => {
  const { tags } = req.body;

  const updated = await prisma.libraryFile.update({
    where: { id: req.params.id },
    data: { tags },
  });

  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  try {
    const file = await prisma.libraryFile.findUnique({
      where: { id: req.params.id }
    });

    if (!file) {
      return res.json({ ok: true, message: "Already removed" });
    }

    const filePath = path.join("uploads", file.path);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await prisma.libraryFile.delete({ where: { id: req.params.id } });

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to delete file");
  }
});

export default router;
