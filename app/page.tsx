"use client"

import { useState } from "react"
import HeroSection from "@/components/HeroSection"
import TextTypeSelector from "@/components/TextTypeSelector"
import DynamicForm from "@/components/DynamicForm"
import ResultCard from "@/components/ResultCard"
import HistoryList from "@/components/HistoryList"
import type { TextType, HistoryItem } from "@/lib/types"

export default function Home() {
  const [selectedType, setSelectedType] = useState<TextType | null>(null)
  const [result, setResult] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])

  const handleGenerate = async (fields: Record<string, string>) => {
    if (!selectedType) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: selectedType, fields }),
      })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.friendly || data.error || "Erro ao gerar texto")
      }

      setResult(data.text)

      const item: HistoryItem = {
        id: crypto.randomUUID(),
        type: selectedType,
        fields,
        result: data.text,
        createdAt: Date.now(),
      }
      setHistory((prev) => [item, ...prev].slice(0, 5))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4">
      <HeroSection
        onGetStarted={() =>
          document.getElementById("app")?.scrollIntoView({ behavior: "smooth" })
        }
      />

      <div id="app" className="space-y-8 pb-24">
        <div className="animate-fade-in-up">
          <TextTypeSelector value={selectedType} onChange={setSelectedType} />
        </div>

        {selectedType && (
          <div key={selectedType} className="animate-fade-in-up">
            <DynamicForm
              type={selectedType}
              onGenerate={handleGenerate}
              loading={loading}
            />
          </div>
        )}

        {error && (
          <div className="animate-fade-in-up rounded-lg border border-red-500 bg-red-900/20 p-4 text-red-200">
            {error}
          </div>
        )}

        {result && (
          <div className="animate-fade-in-up">
            <ResultCard text={result} />
          </div>
        )}

        {history.length > 0 && (
          <div className="animate-fade-in-up">
            <HistoryList history={history} onSelect={setResult} />
          </div>
        )}
      </div>
    </div>
  )
}
