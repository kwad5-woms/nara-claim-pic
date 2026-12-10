import { useState } from 'react'
import { reasons, recordDecision } from './fixtures'
import type { Claim, Finalize } from './types'
import { Modal } from './ui'

export default function DecisionDialog({ claim, action, close, finalize }: { claim: Claim; action: 'approve' | 'reject'; close: () => void; finalize: Finalize }) {
  const [step, setStep] = useState<'approve' | 'remarks' | 'reject'>(action === 'approve' ? 'approve' : 'remarks')
  const [remarks, setRemarks] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const activeReason = remarks.trim()
  const selectedReasons = remarks.split('\n').map(line => line.trim())

  function toggleReason(reason: string, checked: boolean) {
    setRemarks(previous => checked
      ? [previous.trimEnd(), reason].filter(Boolean).join('\n')
      : previous.split('\n').filter(line => line.trim() !== reason).join('\n'))
    setErrorMessage('')
  }

  const titles = { approve: 'Konfirmasi APPROVED', remarks: 'Isi remarks penolakan', reject: 'Konfirmasi REJECT' }
  const descriptions = {
    approve: 'Klaim akan diteruskan ke Validator untuk proses Cetak SPK.',
    remarks: 'Remarks wajib diisi dan akan dikirim ke Validator untuk validasi ulang. Pilih satu atau lebih alasan di bawah dan tambahkan catatan bila diperlukan.',
    reject: 'Klaim dikembalikan ke Validator untuk validasi ulang dengan catatan PIC di bawah ini.',
  }
  function proceed() {
    if (step === 'approve') return finalize(claim.id, recordDecision('APPROVED', 'Disetujui; teruskan untuk Cetak SPK.'))
    if (!activeReason) {
      setErrorMessage('Pilih remarks sebelum melanjutkan.')
      return
    }
    if (step === 'remarks') setStep('reject')
    else finalize(claim.id, recordDecision('REJECTED', activeReason))
  }
  return <Modal title={titles[step]} eyebrow="Keputusan PIC" className={'decision-modal ' + step} close={close}>
    <p>{descriptions[step]}</p>
    <div className="inset"><span className="small-label">Klaim yang ditinjau</span><b>{claim.id} · {claim.applicant}</b></div>
    {step === 'remarks' && <>
      <label className="custom-remarks" htmlFor="rejection-remarks">
        <span>Remarks *</span>
        <textarea id="rejection-remarks" rows={4} placeholder="Pilih alasan di bawah atau tulis catatan penolakan..."
          value={remarks} aria-required="true" aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? 'remarks-error' : undefined}
          onChange={e => { setRemarks(e.target.value); setErrorMessage('') }} />
      </label>
      <div className="reason-checklist" role="group" aria-label="Pilihan alasan penolakan">
        {reasons.map(reason => {
          const selected = selectedReasons.includes(reason)
          return <label className={'reason-choice' + (selected ? ' selected' : '')} key={reason}>
            <input type="checkbox" checked={selected} onChange={e => toggleReason(reason, e.target.checked)} />
            <span>{reason}</span><small>{selected ? 'Dipilih' : 'Pilih'}</small>
          </label>
        })}
      </div>
      {errorMessage && <div id="remarks-error" className="error" role="alert">{errorMessage}</div>}
    </>}
    {step === 'reject' && <div className="inset reject-reason"><span className="small-label">Remarks PIC</span><b>{activeReason}</b></div>}
    <footer className="modal-actions"><button className="btn secondary" onClick={step === 'reject' ? () => setStep('remarks') : close}>{step === 'reject' ? 'Ubah remarks' : 'Batal'}</button>
      <button className={'btn ' + (step === 'reject' ? 'danger' : 'primary')} onClick={proceed}>{step === 'approve' ? 'Ya, approve' : step === 'remarks' ? 'Lanjutkan' : 'Ya, reject'}</button></footer>
  </Modal>
}
