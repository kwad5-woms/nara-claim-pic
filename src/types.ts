export interface Validation {
  status: 'VALID' | 'PENDING' | 'REVISE' | 'REJECTED'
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
  area: string
  component: string
  condition: string
  photo: string | null
}

export interface ClaimDetail {
  phone: string
  email: string
  yearColor: string
  nik: string
  address: string
  policy: string
  ownership: string
  chassis: string | null
  engine: string | null
  incidentType: string
  thirdParty: boolean
  workshopAddress: string
  workshopRegion: string
  at: string
  location: string
  gps: string
  chronology: string
  damages: DamageReport[]
  workshop: string
  documents: { label: string; file: string | null }[]
}

export type ClaimStatus = Decision['status'] | 'validation'

export interface TimelineEntry {
  stage: string
  status: string
  at: string | null
}

export interface Claim {
  id: string
  submitted: string
  submittedAt: string
  workflow: { status: string; stage: string; timeline: TimelineEntry[] }
  applicant: string
  vehicle: string
  plate: string
  validation: Validation
  decision: Decision
  detail?: ClaimDetail
}

export type Finalize = (id: string, decision: RecordedDecision) => void
