export interface AnswerSource {
  id: string
  title: string
}

export type AssistantReply =
  | { kind: "answer"; text: string; sources: AnswerSource[] }
  | { kind: "handoff"; reason: "no_evidence" | "restricted" | "unavailable" }
