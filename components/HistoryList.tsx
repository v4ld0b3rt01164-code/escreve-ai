import type { HistoryItem, TextType } from "@/lib/types"

interface Props {
  history: HistoryItem[]
  onSelect: (text: string) => void
}

const typeLabels: Record<TextType, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  email: "Email",
  marketing: "Marketing",
}

export default function HistoryList({ history, onSelect }: Props) {
  if (history.length === 0) return null

  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-zinc-400">Histórico</h3>
      <div className="space-y-2">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.result)}
            className="w-full rounded-xl border border-zinc-700/50 bg-zinc-800/20 p-4 text-left transition-all duration-200 hover:border-zinc-600 hover:bg-zinc-800/40"
          >
            <div className="mb-1.5 flex items-center gap-2">
              <span className="rounded-md bg-violet-500/10 px-2 py-0.5 text-xs font-medium text-violet-400">
                {typeLabels[item.type]}
              </span>
              <span className="text-xs text-zinc-600">
                {new Date(item.createdAt).toLocaleString("pt-BR")}
              </span>
            </div>
            <p className="truncate text-sm text-zinc-400">
              {item.result.slice(0, 120)}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
