export interface Prompt {
  id: string
  number: string // e.g., "1.1"
  name: string
  content: string // Single content per prompt
  contentNumber: string // e.g., "1.1.1"
  isCancelled: boolean
}

export interface PromptGroup {
  id: string
  number: string // e.g., "1"
  name: string
  prompts: Prompt[]
  isCancelled: boolean
}
