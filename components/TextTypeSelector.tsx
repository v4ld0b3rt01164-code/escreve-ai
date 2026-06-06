import type { TextType } from "@/lib/types"

interface Props {
  value: TextType | null
  onChange: (type: TextType) => void
}

const options: { value: TextType; label: string; description: string }[] = [
  {
    value: "email",
    label: "Email Profissional",
    description: "Email formal para ambiente de trabalho",
  },
  {
    value: "linkedin",
    label: "Post LinkedIn",
    description: "Conteúdo para engajar no LinkedIn",
  },
  {
    value: "product",
    label: "Descrição de Produto",
    description: "Descrição persuasiva para vendas",
  },
  {
    value: "bio",
    label: "Bio Profissional",
    description: "Resumo profissional para perfis",
  },
]

export default function TextTypeSelector({ value, onChange }: Props) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-400">
        Tipo de Texto
      </label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((opt) => {
          const selected = value === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={`rounded-lg border p-4 text-left transition-all ${
                selected
                  ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500"
                  : "border-zinc-700 bg-zinc-800/50 hover:border-zinc-500"
              }`}
            >
              <div className="font-medium text-zinc-100">{opt.label}</div>
              <div className="mt-1 text-sm text-zinc-500">{opt.description}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
