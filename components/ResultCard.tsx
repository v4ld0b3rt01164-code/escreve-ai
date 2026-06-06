"use client"

import { useState } from "react"

interface Props {
  text: string
}

export default function ResultCard({ text }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-800/30">
      <div className="flex items-center justify-between border-b border-zinc-700 p-4">
        <h3 className="text-sm font-medium text-zinc-400">Texto Gerado</h3>
        <button
          onClick={handleCopy}
          className="rounded-md bg-zinc-700 px-3 py-1.5 text-sm text-zinc-200 transition-colors hover:bg-zinc-600"
        >
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </div>
      <div className="p-4">
        <p className="whitespace-pre-wrap text-zinc-100">{text}</p>
      </div>
    </div>
  )
}
