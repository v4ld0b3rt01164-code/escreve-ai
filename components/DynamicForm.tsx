"use client"

import { useState } from "react"
import type { TextType, FieldConfig, Tone } from "@/lib/types"
import { toneOptions } from "@/lib/types"

interface Props {
  type: TextType
  onGenerate: (fields: Record<string, string>) => void
  loading: boolean
}

const fieldsByType: Record<TextType, FieldConfig[]> = {
  instagram: [
    { name: "topic", label: "Tema", type: "text", placeholder: "ex: Dicas de produtividade" },
    { name: "audience", label: "Público-alvo", type: "text", placeholder: "ex: jovens empreendedores" },
  ],
  facebook: [
    { name: "topic", label: "Tema", type: "text", placeholder: "ex: Novo artigo no blog" },
    { name: "goal", label: "Objetivo", type: "text", placeholder: "ex: engajar, vender, divulgar" },
  ],
  linkedin: [
    { name: "topic", label: "Tema", type: "text", placeholder: "ex: Liderança na era digital" },
    { name: "goal", label: "Objetivo", type: "text", placeholder: "ex: engajar, educar, inspirar" },
  ],
  email: [
    { name: "to", label: "Para quem", type: "text", placeholder: "ex: cliente@empresa.com" },
    { name: "subject", label: "Assunto", type: "text", placeholder: "ex: Proposta Comercial" },
  ],
  marketing: [
    { name: "product", label: "Produto/Serviço", type: "text", placeholder: "ex: Curso Online de Python" },
    { name: "audience", label: "Público-alvo", type: "text", placeholder: "ex: iniciantes em programação" },
    { name: "differentiators", label: "Diferenciais", type: "textarea", placeholder: "ex: suporte 1:1, certificado, projetos práticos" },
  ],
}

export default function DynamicForm({ type, onGenerate, loading }: Props) {
  const [fields, setFields] = useState<Record<string, string>>({})
  const [tone, setTone] = useState<Tone>("formal")
  const fieldsDef = fieldsByType[type]
  const hasAllFields = fieldsDef.every((f) => fields[f.name]?.trim())

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!hasAllFields) return
    onGenerate({ ...fields, tone })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-xl border border-zinc-700 bg-zinc-800/20 p-5">
        <p className="mb-4 text-sm text-zinc-500">
          Preencha os campos abaixo para gerar seu texto.
        </p>
        <div className="space-y-4">
          {fieldsDef.map((field) => (
            <div key={field.name}>
              <label className="mb-1.5 block text-sm font-medium text-zinc-400">
                {field.label}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  value={fields[field.name] || ""}
                  onChange={(e) =>
                    setFields((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  rows={3}
                  className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2.5 text-zinc-100 outline-none transition-colors placeholder-zinc-600 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              ) : (
                <input
                  type="text"
                  value={fields[field.name] || ""}
                  onChange={(e) =>
                    setFields((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2.5 text-zinc-100 outline-none transition-colors placeholder-zinc-600 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-700 bg-zinc-800/20 p-5">
        <label className="mb-3 block text-sm font-medium text-zinc-400">
          Tom do Texto
        </label>
        <div className="flex flex-wrap gap-2">
          {toneOptions.map((opt) => {
            const selected = tone === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTone(opt.value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  selected
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      <button
        type="submit"
        disabled={!hasAllFields || loading}
        className="w-full rounded-xl bg-violet-600 py-3.5 font-medium text-white transition-all duration-200 hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-500"
      >
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
              <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="opacity-75" />
            </svg>
            Gerando...
          </span>
        ) : (
          "Gerar Texto"
        )}
      </button>
    </form>
  )
}
