"use client"

import { useState } from "react"
import { toast } from "sonner"

interface FileUploadProps {
  label: string
  accept: string
  fieldName: string
  currentUrl?: string | null
}

export function FileUpload({ label, accept, fieldName, currentUrl }: FileUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [url, setUrl] = useState<string | null>(currentUrl || null)

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("field", fieldName)

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setUrl(data.url)
      toast.success(`${label} uploaded`)
    } catch {
      toast.error(`Failed to upload ${label}`)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <label className="block text-sm font-semibold mb-1">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="file"
          accept={accept}
          onChange={handleUpload}
          disabled={uploading}
          className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:opacity-90"
        />
        {uploading && <span className="text-sm text-muted-foreground">Uploading...</span>}
      </div>
      {url && (
        <a href={url} target="_blank" className="text-xs text-primary hover:underline mt-1 inline-block">
          View current file
        </a>
      )}
    </div>
  )
}