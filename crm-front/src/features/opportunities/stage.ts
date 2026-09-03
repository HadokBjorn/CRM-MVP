import type { OpportunityStage } from "@/types/crm"

export const OPPORTUNITY_STAGES: { value: OpportunityStage; label: string }[] =
  [
    { value: "PROSPECTING", label: "Prospecção" },
    { value: "QUALIFICATION", label: "Qualificação" },
    { value: "PROPOSAL", label: "Proposta" },
    { value: "NEGOTIATION", label: "Negociação" },
    { value: "WON", label: "Ganha" },
    { value: "LOST", label: "Perdida" },
  ]

export function stageLabel(stage: OpportunityStage) {
  return OPPORTUNITY_STAGES.find((item) => item.value === stage)?.label ?? stage
}
