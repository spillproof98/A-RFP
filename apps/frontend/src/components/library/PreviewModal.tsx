import React from "react";
import { LibraryFile } from "../../types/library";

type PreviewModalProps = {
  file: LibraryFile | null;
  onClose: () => void;
};

export default function PreviewModal({ file, onClose }: PreviewModalProps) {
  if (!file) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white w-[80%] h-[80%] p-4 rounded shadow-lg relative">
        <button
          className="absolute top-2 right-2 text-lg"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-3">{file.filename}</h2>

        {file.filename.endsWith(".pdf") ? (
          <iframe
            src={file.previewUrl}
            className="w-full h-full border rounded"
          ></iframe>
        ) : (
          <div className="text-center text-gray-600 mt-10">
            DOCX preview not supported — click download instead.
          </div>
        )}
      </div>
    </div>
  );
}
