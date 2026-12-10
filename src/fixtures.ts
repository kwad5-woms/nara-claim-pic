import type { Claim, RecordedDecision, Validation } from './types'

export const demoAccount = {
  name: 'Nadia Pratama',
  username: 'nadia.pratama',
  password: 'Eclaim2026',
  role: 'PIC Insurance',
  status: 'Aktif',
}
export const reasons = [
  'Dokumen pendukung belum lengkap.',
  'Nomor polisi tidak sesuai dengan STNK.',
  'Perjelas foto kerusakan.',
  'Verifikasi kembali data kejadian.',
] as const

export function recordDecision(status: RecordedDecision['status'], remarks: string, at = '2026-11-24T13:00:00+07:00'): RecordedDecision {
  const followUp = status === 'APPROVED' ? 'Cetak SPK' : status === 'REVISE' ? 'Perlu revisi' : 'Validasi ulang'
  return { status, remarks, at, by: demoAccount.name, followUp }
}

function validated(at: string, note: string): Validation {
  return { status: 'VALID', reviewer: 'Fajar Ramadhan', at, note }
}

function documents(police: boolean) {
  return [
    { label: 'STNK', file: '/docs/stnk-sample.jpg' },
    { label: 'SIM', file: '/docs/sim-sample.jpg' },
    { label: 'Surat kepolisian', file: police ? '/docs/surat-kepolisian-sample.jpg' : null },
  ]
}

export const initialClaims: Claim[] = [
  {
    id: 'CLM-2026-024', submitted: '24 Nov 2026', applicant: 'Rizky Aditya', vehicle: 'Toyota Avanza', plate: 'B 1742 KJA',
    validation: validated('24 Nov 2026 · 11.20 WIB', 'Data pemohon, STNK, SIM, dan foto sesuai. Surat kepolisian tidak dilampirkan.'),
    decision: { status: 'pending' },
    detail: {
      phone: '0812 0000 1742', email: 'rizky.aditya@example.com', yearColor: '2022 / Silver',
      at: '24 Nov 2026 · 09.10 WIB', location: 'Jl. Jend. Sudirman, Jakarta Selatan', gps: '-6.22510, 106.80786',
      chronology: 'Saat melambat di persimpangan, kendaraan di belakang menabrak sisi kiri bumper belakang.',
      damages: [
        { area: 'Samping Kiri', component: 'Bumper', condition: 'Penyok', photo: 'avanza-samping-kiri.jpg' },
        { area: 'Depan', component: 'Lampu', condition: 'Pecah', photo: 'avanza-samping-kiri.jpg' },
        { area: 'Samping Kiri', component: 'Velg', condition: 'Baret', photo: 'avanza-samping-kiri.jpg' },
      ],
      workshop: 'Auto2000 Body & Paint Cilandak',
      documents: documents(false),
    },
  },
  {
    id: 'CLM-2026-023', submitted: '23 Nov 2026', applicant: 'Maya Lestari', vehicle: 'Honda Brio', plate: 'B 2098 UGT',
    validation: validated('24 Nov 2026 · 08.50 WIB', 'Identitas dan dokumen sesuai. Surat kepolisian terlampir; foto tersedia untuk pemeriksaan PIC.'),
    decision: { status: 'pending' },
    detail: {
      phone: '0812 0000 2098', email: 'maya.lestari@example.com', yearColor: '2023 / Putih',
      at: '23 Nov 2026 · 15.35 WIB', location: 'Area parkir Margonda, Depok', gps: '-6.38177, 106.83115',
      chronology: 'Saat keluar dari area parkir, bagian depan kanan kendaraan terserempet kendaraan lain.',
      damages: [
        { area: 'Depan Kanan', component: 'Spatbor', condition: 'Penyok dan tergores', photo: 'foto-023.jpg' },
        { area: 'Depan Kanan', component: 'Bumper', condition: 'Tergores dan klip renggang', photo: 'foto-023.jpg' },
        { area: 'Samping Kanan', component: 'Spion', condition: 'Casing retak dan mika sein pecah', photo: 'foto-023.jpg' },
      ],
      workshop: 'Honda Body & Paint Depok',
      documents: documents(true),
    },
  },
  {
    id: 'CLM-2026-022', submitted: '22 Nov 2026', applicant: 'Dewi Anggraini', vehicle: 'Daihatsu Xenia', plate: 'B 2481 KDL',
    validation: validated('23 Nov 2026 · 09.10 WIB', 'Dokumen lengkap.'),
    decision: recordDecision('APPROVED', 'Dokumen dan bukti sesuai.', '2026-11-23T12:00:00+07:00'),
  },
  {
    id: 'CLM-2026-021', submitted: '21 Nov 2026', applicant: 'Arman Hakim', vehicle: 'Suzuki Ertiga', plate: 'B 1356 UAN',
    validation: validated('22 Nov 2026 · 09.10 WIB', 'Identitas dan dokumen sesuai.'),
    decision: recordDecision('REJECTED', 'Foto kerusakan tidak lengkap.', '2026-11-22T12:00:00+07:00'),
  },
  {
    id: 'CLM-2026-020', submitted: '20 Nov 2026', applicant: 'Bima Prasetyo', vehicle: 'Mitsubishi Xpander', plate: 'B 1590 UBL',
    validation: validated('21 Nov 2026 · 09.10 WIB', 'Dokumen lengkap.'),
    decision: recordDecision('APPROVED', 'Bukti kerusakan terverifikasi.', '2026-11-21T12:00:00+07:00'),
  },
]

export function inQueue(claim: Claim) {
  return claim.validation.status === 'VALID' && claim.decision.status === 'pending'
}
