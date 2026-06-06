import type { TextType } from "./types"

const templates: Record<TextType, (fields: Record<string, string>) => string> = {
  email: (f) =>
    `Gere um email profissional em português.
Para quem: ${f.to}
Assunto: ${f.subject}
Tom: ${f.tone}

Retorne apenas o corpo do email, sem assunto, sem destinatário e sem saudação genérica.`,

  linkedin: (f) =>
    `Gere um post para o LinkedIn em português.
Tema: ${f.topic}
Objetivo: ${f.goal}
Tom: ${f.tone}

Retorne o post completo com corpo e hashtags relevantes.`,

  product: (f) =>
    `Gere uma descrição de produto em português.
Nome do produto: ${f.name}
Público-alvo: ${f.audience}
Diferenciais: ${f.differentiators}
Tom: ${f.tone}

Retorne uma descrição persuasiva e bem estruturada no tom solicitado.`,

  bio: (f) =>
    `Gere uma bio profissional em português.
Nome: ${f.name}
Cargo: ${f.role}
Experiência: ${f.experience}
Tom: ${f.tone}

Retorne apenas a bio, em parágrafo único e fluido.`,
}

export function buildPrompt(type: TextType, fields: Record<string, string>): string {
  const template = templates[type]
  if (!template) {
    throw new Error(`Tipo de texto inválido: ${type}`)
  }
  return template(fields)
}
