import type { TextType } from "@/lib/types"
import { TypeIcon } from "@/components/icons"

interface Props {
  value: TextType | null
  onChange: (type: TextType) => void
}

const options: { value: TextType; label: string; description: string }[] = [
  {
    value: "instagram",
    label: "Instagram",
    description: "Legendas com emojis e hashtags",
  },
  {
    value: "facebook",
    label: "Facebook",
    description: "Posts envolventes com CTA",
  },
  {
    value: "linkedin",
    label: "LinkedIn",
    description: "Conteúdo profissional e rede",
  },
  {
    value: "email",
    label: "Email",
    description: "Comunicação profissional",
  },
  {
    value: "marketing",
    label: "Marketing",
    description: "Produtos e serviços",
  },
]

export default function TextTypeSelector({ value, onChange }: Props) {
  return (
    <div>
      <label className="mb-3 block text-sm font-medium text-zinc-400">
        Tipo de Texto
      </label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((opt) => {
          const selected = value === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={`group relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 ${
                selected
                  ? "border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/10"
                  : "border-zinc-700 bg-zinc-800/30 hover:border-zinc-500 hover:bg-zinc-800/50"
              }`}
            >
              <div
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 ${
                  selected
                    ? "bg-violet-500/20 text-violet-400"
                    : "bg-zinc-700/50 text-zinc-400 group-hover:text-zinc-300"
                }`}
              >
                <TypeIcon type={opt.value} />
              </div>
              <div className="font-medium text-zinc-100">{opt.label}</div>
              <div className="mt-0.5 text-sm text-zinc-500">
                {opt.description}
              </div>
              {selected && (
                <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-violet-500" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
