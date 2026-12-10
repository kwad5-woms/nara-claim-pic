import { mobileData } from './mobile-data'
import { validatorData } from './validator-data'
import type { Claim, ClaimStatus, RecordedDecision } from './types'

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

export const demoTime = validatorData.generatedAt
export const dateFormat = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' })
export const dateTimeFormat = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' })
export function recordDecision(status: RecordedDecision['status'], remarks: string, at = demoTime): RecordedDecision {
  const followUp = status === 'APPROVED' ? 'Cetak SPK' : status === 'REVISE' ? 'Perlu revisi' : 'Validasi ulang'
  return { status, remarks, at, by: demoAccount.name, followUp }
}

export const initialClaims: Claim[] = [...mobileData.claims, ...validatorData.claims].map(source => {
  const customer = source.customerId === validatorData.customer.id ? validatorData.customer : mobileData.customer
  const vehicle = source.kendaraan
  const incident = source.laporanKejadian
  const validation = source.timeline.find(entry => entry.tahap === 'Claim Validation')!
  const approval = source.timeline.find(entry => entry.tahap === 'Claim Approval')!
  const readyForApproval = validation.status === 'In Progress'
  const validationStatus = validation.status === 'Completed' || readyForApproval ? 'VALID' : validation.status === 'Revise' ? 'REVISE' : validation.status === 'Rejected' ? 'REJECTED' : 'PENDING'
  return {
    id: source.nomorKlaim,
    submitted: dateFormat.format(new Date(source.tanggalPengajuan)),
    submittedAt: source.tanggalPengajuan,
    applicant: customer.namaLengkap,
    vehicle: vehicle.merekModel,
    plate: vehicle.nomorPolisi,
    validation: {
      status: validationStatus,
      reviewer: 'Validator',
      at: readyForApproval ? dateTimeFormat.format(new Date(demoTime)) + ' WIB' : validation.waktu ? dateTimeFormat.format(new Date(validation.waktu)) + ' WIB' : 'Belum diperiksa',
      note: readyForApproval ? 'Validasi selesai. Klaim siap ditinjau PIC Insurance.' : source.catatanValidator ?? (validationStatus === 'VALID' ? 'Validasi selesai sesuai timeline klaim.' : 'Menunggu hasil pemeriksaan Validator.'),
    },
    decision: approval.status === 'Completed' && approval.waktu
      ? { status: 'APPROVED', by: 'PIC Insurance', at: approval.waktu, remarks: 'Approval selesai sesuai timeline klaim.', followUp: 'Cetak SPK' }
      : { status: 'pending' },
    workflow: {
      status: source.status,
      stage: readyForApproval ? 'Claim Approval' : source.tahapSaatIni,
      timeline: source.timeline.map(entry => {
        if (readyForApproval && entry.tahap === 'Claim Validation') return { stage: entry.tahap, status: 'Completed', at: demoTime }
        if (readyForApproval && entry.tahap === 'Claim Approval') return { stage: entry.tahap, status: 'In Progress', at: demoTime }
        return { stage: entry.tahap, status: entry.status, at: entry.waktu }
      }),
    },
    detail: {
      phone: customer.nomorTelepon, email: customer.email, nik: customer.nik,
      address: [customer.alamatLengkap, customer.kecamatan, customer.kotaKabupaten, customer.provinsi, customer.kodePos].join(', '),
      yearColor: vehicle.tahun + ' / ' + vehicle.warna,
      policy: vehicle.nomorPolis, ownership: vehicle.statusKepemilikan,
      chassis: vehicle.nomorRangka, engine: vehicle.nomorMesin,
      at: dateTimeFormat.format(new Date(incident.waktuKejadian)) + ' WIB',
      incidentType: incident.jenisKejadian, thirdParty: incident.pihakKetiga,
      location: incident.lokasi,
      gps: incident.latitude !== null && incident.longitude !== null ? incident.latitude + ', ' + incident.longitude : 'Tidak tersedia',
      chronology: incident.kronologi,
      damages: source.kerusakan.map(item => ({ area: item.area, component: item.komponen, condition: item.kondisi, photo: 'avanza-samping-kiri.jpg' })),
      workshop: source.bengkel.nama, workshopAddress: source.bengkel.alamat, workshopRegion: source.wilayahBengkel,
      documents: [
        { label: 'STNK', file: '/docs/stnk-sample.jpg' },
        { label: 'SIM Pengemudi', file: '/docs/sim-sample.jpg' },
        { label: 'Surat Keterangan Kepolisian', file: '/docs/surat-kepolisian-sample.jpg' },
      ],
    },
  }
})

export function inQueue(claim: Claim) {
  return claim.validation.status === 'VALID' && claim.decision.status === 'pending' && claim.workflow.stage === 'Claim Approval'
}

export function claimStatus(claim: Claim): ClaimStatus {
  if (claim.decision.status !== 'pending') return claim.decision.status
  if (claim.validation.status === 'REVISE' || claim.validation.status === 'REJECTED') return claim.validation.status
  return 'pending'
}

export function applyDecision(claim: Claim, decision: RecordedDecision): Claim {
  const approved = decision.status === 'APPROVED'
  const timeline = claim.workflow.timeline.map(entry => {
    if (entry.stage === 'Claim Approval') return { ...entry, status: approved ? 'Completed' : 'Rejected', at: decision.at }
    if (entry.stage === 'Claim Validation' && !approved) return { ...entry, status: 'In Progress', at: decision.at }
    if (entry.stage === 'Surat Perintah Kerja (SPK)' && approved) return { ...entry, status: 'In Progress', at: decision.at }
    return entry
  })
  return {
    ...claim, decision,
    workflow: { status: approved ? 'In Progress' : 'Revise', stage: approved ? 'Surat Perintah Kerja (SPK)' : 'Claim Validation', timeline },
  }
}
