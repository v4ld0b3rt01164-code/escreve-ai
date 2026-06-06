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
    <div className="overflow-hidden rounded-xl border border-zinc-700 bg-zinc-800/20">
      <div className="flex items-center justify-between border-b border-zinc-700/50 px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          <h3 className="text-sm font-medium text-zinc-400">Texto Gerado</h3>
        </div>
        <button
          onClick={handleCopy}
          className="rounded-lg bg-zinc-700/50 px-3 py-1.5 text-sm text-zinc-200 transition-colors hover:bg-zinc-600"
        >
          {copied ? (
            <span className="inline-flex items-center gap-1">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copiado!
            </span>
          ) : (
            <span className="inline-flex items-center gap-1">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copiar
            </span>
          )}
        </button>
      </div>
      <div className="px-5 py-4">
        <p className="whitespace-pre-wrap leading-relaxed text-zinc-100">{text}</p>
      </div>
    </div>
  )
}
