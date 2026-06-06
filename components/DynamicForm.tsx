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
  email: [
    { name: "to", label: "Para quem", type: "text", placeholder: "ex: cliente@empresa.com" },
    { name: "subject", label: "Assunto", type: "text", placeholder: "ex: Proposta Comercial" },
  ],
  linkedin: [
    { name: "topic", label: "Tema", type: "text", placeholder: "ex: Liderança na era digital" },
    { name: "goal", label: "Objetivo", type: "text", placeholder: "ex: engajar, educar, inspirar" },
  ],
  product: [
    { name: "name", label: "Nome do Produto", type: "text", placeholder: "ex: Curso Online de Python" },
    { name: "audience", label: "Público-alvo", type: "text", placeholder: "ex: iniciantes em programação" },
    { name: "differentiators", label: "Diferenciais", type: "textarea", placeholder: "ex: suporte 1:1, certificado, projetos práticos" },
  ],
  bio: [
    { name: "name", label: "Nome", type: "text", placeholder: "ex: Maria Silva" },
    { name: "role", label: "Cargo", type: "text", placeholder: "ex: Desenvolvedora Full Stack" },
    { name: "experience", label: "Experiência", type: "textarea", placeholder: "ex: 5 anos com React e Node.js" },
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
    <form onSubmit={handleSubmit} className="space-y-4">
      {fieldsDef.map((field) => (
        <div key={field.name}>
          <label className="mb-1 block text-sm font-medium text-zinc-400">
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
              className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2.5 text-zinc-100 outline-none placeholder-zinc-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
            />
          ) : (
            <input
              type="text"
              value={fields[field.name] || ""}
              onChange={(e) =>
                setFields((prev) => ({ ...prev, [field.name]: e.target.value }))
              }
              placeholder={field.placeholder}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2.5 text-zinc-100 outline-none placeholder-zinc-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
            />
          )}
        </div>
      ))}

      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-400">
          Tom do Texto
        </label>
        <div className="flex gap-2">
          {toneOptions.map((opt) => {
            const selected = tone === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTone(opt.value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  selected
                    ? "bg-violet-600 text-white"
                    : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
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
        className="w-full rounded-lg bg-violet-600 py-3 font-medium text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-500"
      >
        {loading ? "Gerando..." : "Gerar Texto"}
      </button>
    </form>
  )
}
