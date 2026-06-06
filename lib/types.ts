export type Tone = "formal" | "casual" | "divertido" | "persuasivo"

export const toneOptions: { value: Tone; label: string }[] = [
  { value: "formal", label: "Formal" },
  { value: "casual", label: "Casual" },
  { value: "divertido", label: "Divertido" },
  { value: "persuasivo", label: "Persuasivo" },
]

export type TextType = "instagram" | "facebook" | "linkedin" | "email" | "marketing"

export type FieldConfig = {
  name: string
  label: string
  type: "text" | "textarea"
  placeholder: string
}

export type TextTypeConfig = {
  value: TextType
  label: string
  description: string
  fields: FieldConfig[]
}

export type HistoryItem = {
  id: string
  type: TextType
  fields: Record<string, string>
  result: string
  createdAt: number
}
