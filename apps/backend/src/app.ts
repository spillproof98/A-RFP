import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import rfpRoutes from './routes/rfp.routes'
import aiRoutes from './routes/ai.routes'
import vendorRoutes from './routes/vendor.routes'
import multer from 'multer'
import libraryRoutes from './routes/library.routes'

const upload = multer({ dest: 'uploads/' })

const app = express()
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))
app.use("/uploads", express.static("uploads"));
app.use("/api/library", libraryRoutes)

app.use('/api/rfps', rfpRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/vendors', vendorRoutes)

// example file upload endpoint used by library
app.post('/api/upload', upload.single('file'), (req, res) => {
  res.json({ ok: true, file: req.file })
})

export default app
