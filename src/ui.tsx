import { Check, Clock3, RotateCcw, ShieldCheck, X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import type { ClaimStatus, Validation } from './types'

export function Brand() {
  return <div className="brand"><img src="/logo-naramob-wide.png" alt="NARAMOB" /><small>Insurance Portal</small></div>
}

export function Badge({ status, shield = false }: { status: ClaimStatus | Validation['status']; shield?: boolean }) {
  const Icon = shield ? ShieldCheck : ['pending', 'PENDING', 'validation'].includes(status) ? Clock3 : status === 'REVISE' ? RotateCcw : status === 'REJECTED' ? X : Check
  return <span className={'badge ' + status.toLowerCase()}><Icon size={12} strokeWidth={3} />{status === 'pending' ? 'Need approval' : status === 'validation' || status === 'PENDING' ? 'Dalam validasi' : status}</span>
}

export function Heading({ eyebrow, title, text, aside }: { eyebrow: string; title: string; text?: string; aside?: ReactNode }) {
  return <header className="page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>{aside}</header>
}

export function Modal({ title, eyebrow, className = '', close, children }: { title: string; eyebrow: string; className?: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog className={'modal ' + className} ref={ref} aria-labelledby="modal-title" onCancel={close}>
    <div className="modal-inner">
      <header className="modal-title"><div><span className="eyebrow">{eyebrow}</span><h2 id="modal-title">{title}</h2></div>
        <button className="icon-button" aria-label="Tutup" onClick={close}><X size={16} /></button>
      </header>{children}
    </div>
  </dialog>
}
