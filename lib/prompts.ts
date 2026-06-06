import type { TextType } from "./types"

const templates: Record<TextType, (fields: Record<string, string>) => string> = {
  instagram: (f) =>
    `Gere uma legenda para post no Instagram em português.
Tema: ${f.topic}
Público-alvo: ${f.audience}
Tom: ${f.tone}

Retorne apenas a legenda, com emojis relevantes e hashtags no final. Maximum 4 hashtags.`,

  facebook: (f) =>
    `Gere um post para Facebook em português.
Tema: ${f.topic}
Objetivo: ${f.goal}
Tom: ${f.tone}

Retorne o post completo com texto envolvente e chamada para ação no final. Use no máximo 3 hashtags.`,

  linkedin: (f) =>
    `Gere um post para o LinkedIn em português.
Tema: ${f.topic}
Objetivo: ${f.goal}
Tom: ${f.tone}

Retorne o post completo com corpo estruturado e hashtags relevantes no final.`,

  email: (f) =>
    `Gere um email profissional em português.
Para quem: ${f.to}
Assunto: ${f.subject}
Tom: ${f.tone}

Retorne apenas o corpo do email, sem assunto, sem destinatário e sem saudação genérica.`,

  marketing: (f) =>
    `Gere um texto de marketing para produto ou serviço em português.
Produto/Serviço: ${f.product}
Público-alvo: ${f.audience}
Diferenciais: ${f.differentiators}
Tom: ${f.tone}

Retorne um texto persuasivo e bem estruturado destacando benefícios e chamada para ação.`,
}

export function buildPrompt(type: TextType, fields: Record<string, string>): string {
  const template = templates[type]
  if (!template) {
    throw new Error(`Tipo de texto inválido: ${type}`)
  }
  return template(fields)
}
