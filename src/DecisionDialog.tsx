import { useState } from 'react'
import { ArrowRight, Check, FileText, PenLine } from 'lucide-react'
import { reasons, recordDecision } from './fixtures'
import type { Claim, Finalize } from './types'
import { Modal } from './ui'

export default function DecisionDialog({ claim, action, close, finalize }: { claim: Claim; action: 'approve' | 'reject'; close: () => void; finalize: Finalize }) {
  const [step, setStep] = useState<'approve' | 'remarks' | 'reject'>(action === 'approve' ? 'approve' : 'remarks')
  const [selectedPreset, setSelectedPreset] = useState('')
  const [isCustom, setIsCustom] = useState(false)
  const [customText, setCustomText] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const activeReason = isCustom ? customText.trim() : selectedPreset

  const titles = { approve: 'Konfirmasi APPROVED', remarks: 'Isi remarks penolakan', reject: 'Konfirmasi REJECT' }
  const descriptions = {
    approve: 'Klaim akan diteruskan ke Validator untuk proses Cetak SPK.',
    remarks: 'Remarks wajib diisi dan akan dikirim ke Validator untuk validasi ulang. Pilih salah satu catatan simulasi atau tulis alasan lainnya.',
    reject: 'Klaim dikembalikan ke Validator untuk validasi ulang dengan catatan PIC di bawah ini.',
  }
  function proceed() {
    if (step === 'approve') return finalize(claim.id, recordDecision('APPROVED', 'Disetujui; teruskan untuk Cetak SPK.'))
    if (!activeReason) {
      setErrorMessage(isCustom ? 'Isi alasan penolakan sebelum melanjutkan.' : 'Pilih remarks sebelum melanjutkan.')
      return
    }
    if (step === 'remarks') setStep('reject')
    else finalize(claim.id, recordDecision('REJECTED', activeReason))
  }
  return <Modal title={titles[step]} eyebrow="Keputusan PIC" className={'decision-modal ' + step} close={close}>
    <p>{descriptions[step]}</p>
    <div className="inset"><span className="small-label">Klaim yang ditinjau</span><b>{claim.id} · {claim.applicant}</b></div>
    {step === 'remarks' && <>
      <div className="reason-options">
        {reasons.map(r => (
          <button key={r} type="button" aria-pressed={!isCustom && selectedPreset === r} onClick={() => { setIsCustom(false); setSelectedPreset(r); setErrorMessage('') }}>
            <FileText size={15}/>
            <span><b>{r}</b><small>Contoh catatan untuk Validator</small></span>
            {!isCustom && selectedPreset === r ? <Check size={15}/> : <ArrowRight size={15}/>}
          </button>
        ))}
        <button type="button" aria-pressed={isCustom} onClick={() => { setIsCustom(true); setSelectedPreset(''); setErrorMessage('') }}>
          <PenLine size={15}/>
          <span><b>Alasan lainnya</b><small>Tulis catatan penolakan untuk Validator</small></span>
          {isCustom ? <Check size={15}/> : <ArrowRight size={15}/>}
        </button>
      </div>
      {isCustom && (
        <label className="custom-remarks">
          <span className="small-label">Catatan penolakan</span>
          <textarea
            autoFocus
            rows={3}
            placeholder="Tulis alasan penolakan..."
            value={customText}
            onChange={e => { setCustomText(e.target.value); if (errorMessage) setErrorMessage('') }}
          />
        </label>
      )}
      <small aria-live="polite">
        {activeReason ? 'Remarks dipilih: ' + activeReason : isCustom ? 'Tulis alasan penolakan pada kolom di atas.' : 'Belum ada remarks yang dipilih.'}
      </small>
      {errorMessage && <div className="error" role="alert">{errorMessage}</div>}
    </>}
    {step === 'reject' && <div className="inset reject-reason"><span className="small-label">Remarks PIC</span><b>{activeReason}</b></div>}
    <footer className="modal-actions"><button className="btn secondary" onClick={step === 'reject' ? () => setStep('remarks') : close}>{step === 'reject' ? 'Ubah remarks' : 'Batal'}</button>
      <button className={'btn ' + (step === 'reject' ? 'danger' : 'primary')} onClick={proceed}>{step === 'approve' ? 'Ya, approve' : step === 'remarks' ? 'Lanjutkan' : 'Ya, reject'}</button></footer>
  </Modal>
}
