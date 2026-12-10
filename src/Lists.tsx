import { ArrowRight, CalendarDays, Check, Clock3, FileText, Inbox, ListFilter, RotateCcw, Search, ShieldCheck, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { inQueue } from './fixtures'
import { navigateLink } from './router'
import type { Claim } from './types'
import { Badge, Heading } from './ui'

const statusCards = [
  { status: 'pending', label: 'Menunggu Approval', note: 'Belum diputuskan PIC', icon: Clock3 },
  { status: 'APPROVED', label: 'APPROVED', note: 'Diteruskan untuk Cetak SPK', icon: Check },
  { status: 'REVISE', label: 'REVISE', note: 'Perlu revisi', icon: RotateCcw },
  { status: 'REJECTED', label: 'REJECTED', note: 'Kembali untuk validasi ulang', icon: X },
] as const

function DetailLink({ claim }: { claim: Claim }) {
  return <a className="detail-link" href={'/klaim/' + claim.id} onClick={navigateLink}>Lihat Detail <ArrowRight size={14}/></a>
}

function Table({ headings, widths, children, className = '' }: { headings: string[]; widths: number[]; children: ReactNode; className?: string }) {
  return <div className="table-scroll"><table className={className}><colgroup>
    {widths.map((width, i) => <col key={i} style={{ width: width + '%' }}/>)}
  </colgroup><thead><tr>{headings.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{children}</tbody></table></div>
}

export function Dashboard({ claims }: { claims: Claim[] }) {
  const groups = statusCards.map(card => ({ ...card, count: claims.filter(c => c.decision.status === card.status).length }))
  const cards = [{ status: 'total', label: 'Total Pengajuan', note: 'Seluruh klaim dalam portal', count: claims.length, icon: FileText }, ...groups]
  return <>
    <Heading eyebrow="Ringkasan portal" title="Dashboard" text="Pantau pengajuan dan kelola keputusan klaim kendaraan." aside={<span className="calendar"><CalendarDays size={15}/> November 2026</span>}/>
    <div className="metrics">{cards.map(({ status, label, count, icon: Icon, note }) => <section className="card metric" key={status}><div><span>{label}</span><span className={'tile ' + status.toLowerCase()}><Icon size={16}/></span></div><strong>{count}</strong><small>{note}</small></section>)}</div>
    <div className="summary"><section className="card chart"><div className="section-head"><h2>Distribusi status klaim</h2><small>Semua pengajuan</small></div>
      {groups.map(({ status, label, count }) => <div className="chart-row" key={status}><span>{status === 'pending' ? 'Menunggu approval' : label}</span><div className="track"><div className={status.toLowerCase()} style={{width: (count / claims.length * 100) + '%'}}/></div><b>{count}</b></div>)}
      <div className="axis">{Array.from({length: claims.length + 1}, (_, i) => <span key={i}>{i}</span>)}</div>
    </section>
    <section className="card queue-card"><span className="tile"><Inbox/></span><h2>Antrean keputusan</h2><p>Tinjau klaim yang sudah berstatus VALID dari Validator.</p><a className="btn" href="/pengajuan" onClick={navigateLink}><ArrowRight/>Buka pengajuan</a></section></div>
    <section className="card table-card"><header className="table-head compact"><h2>Klaim terbaru</h2><a href="/pengajuan" onClick={navigateLink}>Lihat pengajuan <ArrowRight size={13}/></a></header>
      <Table headings={['No. klaim','Tanggal masuk','Pemohon','Kendaraan','Status','Aksi']} widths={[15.1,13.8,16,16.9,15.6,22.6]} className="recent">
        {claims.map(c => <tr key={c.id}><td className="id">{c.id}</td><td>{c.submitted}</td><td className="applicant">{c.applicant}</td><td>{c.vehicle}</td><td><Badge status={c.decision.status}/></td><td>{inQueue(c) ? <DetailLink claim={c}/> : '—'}</td></tr>)}
      </Table>
    </section>
  </>
}

function Filter({ label, value, options, change, name }: { label: string; value: string; options: string[]; change: (value: string) => void; name: string }) {
  const [open, setOpen] = useState(false)
  return <div className="filter-wrap"><button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}><ListFilter/>{label}</button>
    {open && <label className="filter-menu">{name}<select autoFocus value={value} onChange={e => {change(e.target.value); setOpen(false)}} onKeyDown={e => {if (e.key === 'Escape') setOpen(false)}}>
      {options.map(option => <option key={option}>{option}</option>)}</select></label>}
  </div>
}

export function InboxPage({ claims }: { claims: Claim[] }) {
  const [query, setQuery] = useState('')
  const [vehicle, setVehicle] = useState('Semua kendaraan')
  const [resetKey, setResetKey] = useState(0)
  const pending = claims.filter(inQueue)
  const rows = pending.filter(c => (vehicle === 'Semua kendaraan' || c.vehicle === vehicle) && (c.id + ' ' + c.applicant).toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <Heading eyebrow="Antrean klaim" title="Pengajuan Masuk" text="Tinjau pengajuan yang menunggu keputusan PIC Insurance."/>
    <section className="card inbox-note"><span className="tile"><ShieldCheck/></span><div><b>Hanya klaim berstatus VALID</b><p>Klaim yang sudah diputuskan otomatis berpindah ke Riwayat Keputusan.</p></div></section>
    <section className="card table-card"><header className="table-head"><h2>Daftar pengajuan</h2><div className="controls">
      <label className="search"><Search size={16}/><input aria-label="Cari nomor klaim atau pemohon" placeholder="Cari nomor klaim atau pemohon" value={query} onChange={e => setQuery(e.target.value)}/></label>
      <Filter key={resetKey} label="Filter" name="Kendaraan" value={vehicle} options={['Semua kendaraan', ...new Set(pending.map(c => c.vehicle))]} change={setVehicle}/>
      <button className="btn" onClick={() => {setQuery(''); setVehicle('Semua kendaraan'); setResetKey(resetKey + 1)}}>Reset</button>
    </div></header>
    <Table headings={['No. klaim','Tanggal masuk','Pemohon','Kendaraan','No. polisi','Status','Aksi']} widths={[13.6,12.6,14.8,14.6,11.8,11.4,21.2]} className="inbox-table">
      {rows.map(c => <tr key={c.id}><td className="id">{c.id}</td><td>{c.submitted}</td><td className="applicant">{c.applicant}</td><td>{c.vehicle}</td><td>{c.plate}</td><td><Badge status={c.validation.status}/></td><td><DetailLink claim={c}/></td></tr>)}
      {!rows.length && <tr><td colSpan={7} className="empty">{pending.length ? 'Tidak ada pengajuan yang cocok.' : 'Tidak ada pengajuan yang menunggu keputusan.'}</td></tr>}
    </Table><footer>Menampilkan klaim VALID yang belum diputuskan.</footer></section>
  </>
}

const dateFormat = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' })
export function HistoryPage({ claims, notice }: { claims: Claim[]; notice: string }) {
  const [status, setStatus] = useState('Semua status')
  const rows = claims.flatMap(c => c.decision.status === 'pending' || (status !== 'Semua status' && c.decision.status !== status) ? [] : [{ claim: c, decision: c.decision }])
    .sort((a,b) => b.decision.at.localeCompare(a.decision.at))
  return <>
    <Heading eyebrow="Arsip klaim" title="Riwayat Keputusan" text="Lihat keputusan PIC dan catatan yang diteruskan ke Validator."/>
    {notice && <div className="card notice" role="status"><Check/>{notice}</div>}
    <section className="card table-card"><header className="table-head"><h2>Keputusan klaim</h2><div className="controls"><small>{status}</small>
      <Filter label="Filter status" name="Keputusan" value={status} options={['Semua status','APPROVED','REVISE','REJECTED']} change={setStatus}/></div></header>
      <Table headings={['No. klaim','Tgl. keputusan','Pemohon','Kendaraan','Keputusan','Remarks / Catatan PIC']} widths={[13.3,12.8,14.7,14.6,11.1,33.5]} className="history-table">
        {rows.map(({ claim: c, decision: d }) => <tr key={c.id}><td className="id">{c.id}</td><td>{dateFormat.format(new Date(d.at))}</td><td className="applicant">{c.applicant}</td><td>{c.vehicle}</td><td><Badge status={d.status}/></td><td>{d.remarks}</td></tr>)}
        {!rows.length && <tr><td className="empty" colSpan={6}>Belum ada keputusan dengan status ini.</td></tr>}
      </Table><footer>Waktu keputusan mengikuti simulasi 24 November 2026.</footer>
    </section>
  </>
}
