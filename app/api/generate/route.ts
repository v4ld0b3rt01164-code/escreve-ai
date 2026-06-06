import { NextRequest, NextResponse } from "next/server"
import { generateText } from "@/lib/openrouter"
import { buildPrompt } from "@/lib/prompts"
import type { TextType } from "@/lib/types"

export async function POST(req: NextRequest) {
  try {
    const { type, fields } = await req.json()

    if (!type || !fields) {
      return NextResponse.json(
        { error: "Os campos type e fields são obrigatórios." },
        { status: 400 },
      )
    }

    const prompt = buildPrompt(type as TextType, fields)
    const text = await generateText(prompt)

    return NextResponse.json({ text })
  } catch (err) {
    console.error("Erro ao gerar texto:", err)
    const message =
      err instanceof Error ? err.message : "Erro interno do servidor."

    const isQuota =
      message.includes("429") ||
      message.includes("quota") ||
      message.includes("Quota") ||
      message.includes("rate limit") ||
      message.includes("too many requests") ||
      message.includes("Limite de requisições gratuito excedido")

    let friendly: string
    let status: number

    if (isQuota) {
      friendly = "Limite de requisições gratuito atingido. Aguarde alguns minutos e tente novamente."
      status = 429
    } else if (message.includes("OPENROUTER_API_KEY")) {
      friendly = "Configure sua chave da OpenRouter nas variáveis de ambiente."
      status = 401
    } else {
      friendly = "Erro ao gerar texto. Verifique sua chave da API nas variáveis de ambiente."
      status = 500
    }

    return NextResponse.json({ friendly }, { status })
  }
}
