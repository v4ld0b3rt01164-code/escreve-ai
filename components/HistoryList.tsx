import type { HistoryItem, TextType } from "@/lib/types"

interface Props {
  history: HistoryItem[]
  onSelect: (text: string) => void
}

const typeLabels: Record<TextType, string> = {
  email: "Email",
  linkedin: "LinkedIn",
  product: "Produto",
  bio: "Bio",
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
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800/30 p-3 text-left transition-colors hover:bg-zinc-800/50"
          >
            <div className="mb-1 flex items-center gap-2">
              <span className="text-xs font-medium uppercase text-violet-400">
                {typeLabels[item.type]}
              </span>
              <span className="text-xs text-zinc-600">
                {new Date(item.createdAt).toLocaleString("pt-BR")}
              </span>
            </div>
            <p className="truncate text-sm text-zinc-400">
              {item.result.slice(0, 100)}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
