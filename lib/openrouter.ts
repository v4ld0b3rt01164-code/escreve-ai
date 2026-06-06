import OpenAI from "openai"

function createClient() {
  return new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY || "sk-placeholder",
    defaultHeaders: {
      "HTTP-Referer": process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000",
      "X-Title": "EscreveAI",
    },
  })
}

const models = [
  "openai/gpt-oss-120b:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "google/gemma-4-31b-it:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "deepseek/deepseek-v4-flash",
]

function extractStatus(err: unknown): number | null {
  if (err instanceof OpenAI.APIError) return err.status
  return null
}

export async function generateText(prompt: string): Promise<string> {
  if (
    !process.env.OPENROUTER_API_KEY ||
    process.env.OPENROUTER_API_KEY === "sua_chave_aqui"
  ) {
    throw new Error("OPENROUTER_API_KEY não configurada")
  }

  const errors: { model: string; status: number | null; message: string }[] = []

  for (const model of models) {
    try {
      const client = createClient()
      const completion = await client.chat.completions.create({
        model,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1024,
      })
      const text = completion.choices[0]?.message?.content || ""
      if (text) return text
    } catch (err) {
      const status = extractStatus(err)
      const message = err instanceof Error ? err.message : String(err)
      errors.push({ model, status, message })
      console.warn(`OpenRouter [${model}] (${status}): ${message}`)

      if (status !== 429) break
    }
  }

  const quotaModels = errors.filter((e) => e.status === 429)
  if (quotaModels.length === models.length) {
    throw new Error(
      "Limite de requisições gratuito excedido na OpenRouter. Aguarde alguns minutos e tente novamente.",
    )
  }

  throw new Error(
    `Todos os modelos falharam. Primeiro erro: ${errors[0]?.message || "desconhecido"}`,
  )
}
