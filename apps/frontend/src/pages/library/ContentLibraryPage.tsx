import React, { useEffect, useState } from 'react'
import Card from '../../components/ui/card'
import { apiGet, apiPost } from '../../lib/api'
import { LibraryFile } from '../../types/library'
import PreviewModal from "../../components/library/PreviewModal";




export default function ContentLibraryPage(){
  const [files, setFiles] = useState<LibraryFile[]>([])
  const [previewFile, setPreviewFile] = useState<LibraryFile | null>(null);


  // Load files on page load
  useEffect(() => {
    loadFiles()
  }, [])

  async function loadFiles() {
    const data = await apiGet<LibraryFile[]>('/library/files')
    setFiles(data)
  }

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const form = new FormData()
    form.append("file", file)

    const res = await fetch('/api/library/upload', {
      method: 'POST',
      body: form
    })

    const uploaded = await res.json()
    setFiles(prev => [uploaded, ...prev])
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Content Library</h2>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <div className="border-dashed border-2 border-gray-200 p-8 rounded text-center">
            <div className="text-lg font-semibold">Drag & drop files here</div>
            <div className="text-sm text-muted mt-2">
              Supports PDF, DOCX, XLSX, images
            </div>

            <div className="mt-4">
              <input type="file" onChange={onUpload} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="text-sm text-muted">Stats</div>
          <div className="mt-3">
            <div>Total files: {files.length}</div>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold">Files</h3>
        <ul className="mt-3 space-y-2">
          {files.map((file) => (
            <li key={file.id} className="flex items-center justify-between">
              <div>{file.filename}</div>

              <div className="flex gap-3">
                <button
                  className="text-sm text-blue-600"
                  onClick={() => setPreviewFile(file)}
                >
                  Preview
                </button>
                {previewFile && (
  <PreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />
)}

                

                <a
                  href={file.downloadUrl}
                  download
                  className="text-sm text-green-600"
                >
                  Download
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
  
}
