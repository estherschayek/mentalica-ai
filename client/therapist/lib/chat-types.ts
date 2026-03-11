export type StepType =
  | "free_answer"
  | "message"
  | "upload_file"
  | "upload_link"
  | "connect_router"
  | "end_chat"

export interface ChatStep {
  id: string
  type: StepType
  data: Record<string, string>
}

export interface BranchAnswer {
  id: string
  text: string
  children: ChatItem[]
}

export interface ChatBranch {
  id: string
  question: string
  answers: BranchAnswer[]
}

export type ChatItem =
  | { kind: "step"; step: ChatStep }
  | { kind: "branch"; branch: ChatBranch }

export interface BranchPathSegment {
  branchId: string
  answerId: string
}

export function getItemsAtPath(
  rootItems: ChatItem[],
  path: BranchPathSegment[]
): ChatItem[] {
  let current = rootItems
  for (const seg of path) {
    const branchItem = current.find(
      (it) => it.kind === "branch" && it.branch.id === seg.branchId
    )
    if (!branchItem || branchItem.kind !== "branch") return current
    const answer = branchItem.branch.answers.find(
      (a) => a.id === seg.answerId
    )
    if (!answer) return current
    current = answer.children
  }
  return current
}
