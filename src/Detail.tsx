import { ArrowLeft, Check, Eye, FileText, MapPin, X } from 'lucide-react'
import { useState } from 'react'
import type { Claim, ClaimDetail, Finalize } from './types'
import { Badge, Heading, Modal } from './ui'
import { inQueue } from './fixtures'
import { navigateLink } from './router'
import DecisionDialog from './DecisionDialog'

function Field({ label, value }: { label: string; value: string }) {
  return <div className="field"><dt className="small-label">{label}</dt><dd>{value}</dd></div>
}

export default function Detail({ claim, detail, finalize }: { claim: Claim; detail: ClaimDetail; finalize: Finalize }) {
  const [action, setAction] = useState<'approve' | 'reject' | null>(null)
  const [preview, setPreview] = useState<{label: string; file: string} | null>(null)
  const validation = claim.validation
  return <>
    <a className="back" href="/pengajuan" onClick={navigateLink}><ArrowLeft size={16}/>Kembali ke Pengajuan Masuk</a>
    <Heading eyebrow="Detail Claim" title={claim.id} aside={<Badge status={claim.decision.status}/>}/>
    <div className="detail-grid"><div className="detail-col">
      <section className="card detail-card"><h2>Data pemohon &amp; kendaraan</h2><dl className="info-grid"><Field label="Pemohon" value={claim.applicant}/><Field label="No. telepon" value={detail.phone}/><Field label="Email" value={detail.email}/></dl><hr/>
      <dl className="info-grid"><Field label="Kendaraan" value={claim.vehicle}/><Field label="No. polisi" value={claim.plate}/><Field label="Tahun / Warna" value={detail.yearColor}/></dl></section>
      <section className="card detail-card"><h2>Laporan kejadian</h2><dl className="incident-grid"><Field label="Tanggal & waktu" value={detail.at}/><Field label="Lokasi" value={detail.location}/></dl>
        <div className="gps"><MapPin size={15}/> GPS &nbsp;{detail.gps}</div><hr/><dl className="story-fields"><Field label="Kronologi" value={detail.chronology}/><Field label="Kerusakan" value={detail.damage}/></dl>
      </section>
      <section className="card detail-card workshop"><span className="eyebrow">Bengkel tujuan</span><h3>{detail.workshop}</h3></section>
    </div><div className="detail-col">
      <section className="card detail-card documents"><h2>Foto &amp; dokumen</h2>
        <button className="photo-row" onClick={() => setPreview({label: 'Foto kerusakan', file: detail.photo})}><img src={'/lampiran/' + detail.photo} alt={'Kerusakan ' + claim.vehicle}/><span><b>Foto kerusakan</b><small>1 foto · Lihat pratinjau</small></span><Eye size={17}/></button>
        <hr/>{detail.documents.map(({ label, file }) => {
          const content = <><span className={'tile ' + (file ? '' : 'missing')}><FileText size={13}/></span><span><b>{label}</b><small>{file ?? 'Tidak terlampir'}</small></span>{file && <Eye size={17}/>}</>
          return file ? <button key={label} className="doc-row" onClick={() => setPreview({label, file})}>{content}</button> : <div className="doc-row" key={label}>{content}</div>
        })}
      </section>
      <section className="card detail-card validation"><div className="section-head"><h2>Hasil validasi</h2><Badge status={validation.status} shield/></div>
        <p>{validation.reviewer} &nbsp;·&nbsp; {validation.at}</p><div className="inset"><span className="small-label">Catatan Validator</span>{validation.note}</div>
      </section>
    </div></div>
    <section className="card decision-bar"><div><b>Keputusan PIC Insurance</b><p>{claim.decision.status === 'pending' ? 'Pilih keputusan setelah meninjau bukti klaim.' : claim.decision.remarks}</p></div>
      {inQueue(claim) ? <div className="controls"><button className="btn reject-btn" onClick={() => setAction('reject')}><X/>Reject</button><button className="btn primary" onClick={() => setAction('approve')}><Check/>Approve</button></div> : <Badge status={claim.decision.status}/>}
    </section>
    {action && inQueue(claim) && <DecisionDialog claim={claim} action={action} close={() => setAction(null)} finalize={finalize}/>}
    {preview && <Modal eyebrow={claim.id} title={preview.label} className="preview" close={() => setPreview(null)}>
      {preview.file.endsWith('.jpg') ? <img src={'/lampiran/' + preview.file} alt={preview.label + ' ' + claim.vehicle}/> : <><object type="application/pdf" data={'/lampiran/' + preview.file} aria-label={preview.label}/><a href={'/lampiran/' + preview.file} target="_blank" rel="noreferrer">Buka {preview.file}</a></>}
    </Modal>}
  </>
}
