import { ArrowLeft, Check, Eye, FileText, MapPin, X } from 'lucide-react'
import { useState } from 'react'
import type { Claim, ClaimDetail, Finalize } from './types'
import { Badge, Modal } from './ui'
import { claimStatus, dateTimeFormat, inQueue } from './fixtures'
import { navigateLink } from './router'
import DecisionDialog from './DecisionDialog'

function Field({ label, value }: { label: string; value: string }) {
  return <div className="field"><dt className="small-label">{label}</dt><dd>{value}</dd></div>
}

export default function Detail({ claim, detail, finalize }: { claim: Claim; detail: ClaimDetail; finalize: Finalize }) {
  const [action, setAction] = useState<'approve' | 'reject' | null>(null)
  const [preview, setPreview] = useState<{ label: string; file: string; document?: boolean } | null>(null)
  const validation = claim.validation
  const damages = detail.damages

  return <>
    <a className="back-pill" href="/pengajuan" onClick={navigateLink}><ArrowLeft size={14} />Kembali</a>
    <header className="detail-heading">
      <div className="detail-title-row">
        <h1>{claim.id}</h1>
        <Badge status={claimStatus(claim)} />
      </div>
      <p>{claim.workflow.status} · {claim.workflow.stage}</p>
    </header>

    <div className="detail-top-grid">
      <div className="detail-col">
        <section className="card detail-card">
          <h2>01 · Pemohon dan kendaraan</h2>
          <dl className="info-grid">
            <Field label="Nama pemohon" value={claim.applicant} />
            <Field label="Nomor telepon" value={detail.phone} />
            <Field label="Nomor polis" value={detail.policy} />
            {/* <Field label="Email" value={detail.email} /> */}
          </dl>
          <dl className="info-grid info-grid-second">
            <Field label="Kendaraan" value={claim.vehicle} />
            <Field label="Nomor polisi" value={claim.plate} />
            <Field label="Tanggal pengajuan" value={claim.submitted} />
          </dl>
          <hr />
          <dl className="info-grid">
            <Field label="Tahun / Warna" value={detail.yearColor} />
            {/* <Field label="Nomor polis" value={detail.policy} /> */}
            <Field label="Kepemilikan" value={detail.ownership} />
            <Field label="NIK" value={detail.nik} />
            <Field label="Nomor rangka" value={detail.chassis ?? 'Tidak tersedia'} />
            <Field label="Nomor mesin" value={detail.engine ?? 'Tidak tersedia'} />
          </dl>
          <dl className="story-fields address-field"><Field label="Alamat pemohon" value={detail.address} /></dl>
        </section>

        <section className="card detail-card">
          <h2>02 · Kejadian dan lokasi</h2>
          <dl className="info-grid">
            <Field label="Waktu kejadian" value={detail.at} />
            <Field label="Lokasi kejadian" value={detail.location} />
            <Field label="Koordinat GPS" value={detail.gps} />
          </dl>
          <hr />
          <dl className="story-fields">
            <Field label="Jenis kejadian" value={detail.incidentType} />
            <Field label="Melibatkan pihak ketiga" value={detail.thirdParty ? 'Ya' : 'Tidak'} />
            <Field label="Kronologi" value={detail.chronology} />
          </dl>
        </section>
      </div>

      <div className="detail-col">
        <section className="card detail-card documents">
          <h2>Bukti pendukung</h2>
          <p className="doc-subtitle">Pratinjau dokumen yang dilampirkan.</p>
          <div className="doc-list">
            {detail.documents.map(({ label, file }) => {
              const content = <>
                <span className={'tile ' + (file ? '' : 'missing')}><FileText size={14} /></span>
                <span><b>{label}</b><small>{file ? 'Gambar · ' + file.split('/').pop() : 'Tidak terlampir'}</small></span>
                {file && <Eye size={16} />}
              </>
              return file
                ? <button key={label} className="doc-box" onClick={() => setPreview({ label, file, document: true })}>{content}</button>
                : <div className="doc-box is-missing" key={label}>{content}</div>
            })}
          </div>
        </section>

        <section className="card detail-card workshop-card">
          <h2>Bengkel tujuan</h2>
          <div className="workshop-row">
            <span className="tile"><MapPin size={15} /></span>
            <div>
              <b>{detail.workshop}</b>
              <small>{detail.workshopAddress}</small><small>{detail.workshopRegion}</small>
            </div>
          </div>
        </section>
      </div>
    </div>

    <section className="card detail-card damage-section" aria-labelledby="damage-title">
      <header className="damage-head">
        <div className="damage-title-row">
          <h2 id="damage-title">03 &nbsp;·&nbsp; Kerusakan, kondisi &amp; foto</h2>
          <span className="damage-count">{damages.length} laporan kerusakan</span>
        </div>
        <p>Tinjau setiap area kerusakan, bagian, kondisi, dan bukti foto pendukung.</p>
      </header>
      <div className="damage-grid">
        {damages.map((item, idx) => (
          <article className="damage-card" key={item.area + item.component + idx}>
            {item.photo ? <button type="button" className="damage-thumb" aria-label={'Lihat foto kerusakan #' + (idx + 1) + ' · ' + item.component}
              onClick={() => { if (item.photo) setPreview({ label: 'Foto kerusakan #' + (idx + 1), file: item.photo }) }}>
              <img src={'/lampiran/' + item.photo} alt={'Foto pendukung ' + claim.vehicle} />
              <span className="damage-tag">Kerusakan #{idx + 1}</span>
              <span className="photo-pill"><Eye size={16} />Lihat foto</span>
            </button> : <div className="damage-no-photo"><FileText size={24} /><b>Kerusakan #{idx + 1}</b><span>Foto tidak terlampir</span></div>}
            <dl className="damage-body">
              <div className="damage-area"><dt>Area Kerusakan</dt><dd>{item.area}</dd></div>
              <div><dt>Bagian</dt><dd>{item.component}</dd></div>
              <div><dt>Kondisi</dt><dd>{item.condition}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </section>

    <section className="card detail-card validation">
      <div className="section-head">
        <h2>04 · Catatan tindak lanjut</h2>
        <Badge status={validation.status} shield />
      </div>
      <p className="validation-note">{validation.note}</p>
      <small className="validation-meta">{validation.reviewer} &nbsp;·&nbsp; {validation.at}</small>
    </section>

    <section className="card detail-card claim-timeline">
      <h2>05 · Timeline klaim</h2>
      <ol>{claim.workflow.timeline.map(entry => <li key={entry.stage}>
        <div><b>{entry.stage}</b><span className="timeline-status">{entry.status}</span></div>
        <small>{entry.at ? dateTimeFormat.format(new Date(entry.at)) + ' WIB' : 'Belum dijalankan'}</small>
      </li>)}</ol>
    </section>

    <section className="card decision-bar">
      <div>
        <b>Keputusan PIC Insurance</b>
        <p>{claim.decision.status === 'pending' ? (inQueue(claim) ? 'Pilih keputusan setelah meninjau bukti klaim.' : 'Klaim berada pada tahap ' + claim.workflow.stage + '.') : claim.decision.remarks}</p>
      </div>
      {inQueue(claim)
        ? <div className="controls">
            <button className="btn reject-btn" onClick={() => setAction('reject')}><X />Reject</button>
            <button className="btn primary" onClick={() => setAction('approve')}><Check />Approve</button>
          </div>
        : <Badge status={claimStatus(claim)} />}
    </section>

    {action && inQueue(claim) && <DecisionDialog claim={claim} action={action} close={() => setAction(null)} finalize={finalize} />}
    {preview && <Modal eyebrow={claim.id} title={preview.label} className={preview.document ? 'document-preview' : 'preview'} close={() => setPreview(null)}>
      <img src={preview.document ? preview.file : '/lampiran/' + preview.file} alt={preview.label + ' ' + claim.vehicle} />
    </Modal>}
  </>
}
