export interface Validation {
  status: 'VALID' | 'INVALID'
  reviewer: string
  at: string
  note: string
}

export interface RecordedDecision {
  status: 'APPROVED' | 'REJECTED' | 'REVISE'
  by: string
  at: string
  remarks: string
  followUp: 'Cetak SPK' | 'Validasi ulang' | 'Perlu revisi'
}

export type Decision = { status: 'pending' } | RecordedDecision

export interface DamageReport {
  description: string
  component: string
  condition: string
  photo: string
}

export interface ClaimDetail {
  phone: string
  email: string
  yearColor: string
  at: string
  location: string
  gps: string
  chronology: string
  damage: string
  damages?: DamageReport[]
  workshop: string
  photo: string
  documents: { label: string; file: string | null }[]
}

export interface Claim {
  id: string
  submitted: string
  applicant: string
  vehicle: string
  plate: string
  validation: Validation
  decision: Decision
  detail?: ClaimDetail
}

export type Finalize = (id: string, decision: RecordedDecision) => void
