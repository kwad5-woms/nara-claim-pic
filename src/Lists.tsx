import { ArrowRight, Check, Clock3, FileText, ListFilter, RotateCcw, Search, ShieldCheck, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { inQueue } from './fixtures'
import { navigateLink } from './router'
import type { Claim } from './types'
import { Badge, Heading } from './ui'

const statusCards = [
  { status: 'pending', label: 'Need Approval', note: 'Belum diputuskan PIC', icon: Clock3 },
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

const months: Record<string, number> = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, Mei: 4, Jun: 5, Jul: 6, Agu: 7, Sep: 8, Okt: 9, Nov: 10, Des: 11 }
const leadBuckets = [
  { key: 'same', label: 'Same Day', soft: false },
  { key: '1d', label: '1 Day', soft: false },
  { key: '2d', label: '2 Day', soft: false },
  { key: '3d', label: '3 Day', soft: true },
  { key: 'gt3', label: '> 3 Day', soft: true },
] as const

function parseSubmittedDate(submitted: string) {
  const [day, mon, year] = submitted.split(' ')
  return Date.UTC(Number(year), months[mon] ?? 0, Number(day))
}

function leadBucketKey(claim: Claim) {
  const start = parseSubmittedDate(claim.submitted)
  const endDate = claim.decision.status === 'pending' ? new Date('2026-11-24T12:00:00+07:00') : new Date(claim.decision.at)
  const end = Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate())
  const days = Math.max(0, Math.round((end - start) / 86_400_000))
  if (days === 0) return 'same'
  if (days === 1) return '1d'
  if (days === 2) return '2d'
  if (days === 3) return '3d'
  return 'gt3'
}

export function Dashboard({ claims }: { claims: Claim[] }) {
  const [selectedStatus, setSelectedStatus] = useState<Claim['decision']['status'] | 'total'>('total')
  const filteredClaims = claims.filter(claim => selectedStatus === 'total' || claim.decision.status === selectedStatus)
  const selectedLabel = statusCards.find(card => card.status === selectedStatus)?.label ?? 'Semua status'
  const groups = statusCards.map(card => ({ ...card, count: claims.filter(c => c.decision.status === card.status).length }))
  const cards = [{ status: 'total' as const, label: 'Total Claim', note: 'Seluruh klaim dalam portal', count: claims.length, icon: FileText }, ...groups]
  const leadCounts = leadBuckets.map(bucket => ({ ...bucket, count: filteredClaims.filter(c => leadBucketKey(c) === bucket.key).length }))
  const yMax = Math.max(4, Math.ceil(Math.max(...leadCounts.map(b => b.count)) / 2) * 2)
  const yTicks = [yMax, yMax / 2, 0]
  return <>
    <div className="metrics">{cards.map(({ status, label, count, icon: Icon, note }) => <button type="button" className="card metric" key={status} aria-pressed={selectedStatus === status} onClick={() => setSelectedStatus(status)}><div><span>{label}</span><span className={'tile ' + status.toLowerCase()}><Icon size={16}/></span></div><strong>{count}</strong><small>{note}</small></button>)}</div>
    <div className="summary"><section className="card lead-chart">
      <div className="lead-head">
        <div>
          <div className="lead-title"><h2>Lead Time</h2><span className="lead-pill">{selectedLabel}</span></div>
          <p>Distribusi waktu penanganan klaim berdasarkan kategori status di atas ({filteredClaims.length} pengajuan).</p>
        </div>
        <span className="lead-legend"><i />Total Pengajuan</span>
      </div>
      <div className="lead-plot">
        <div className="lead-yaxis">{yTicks.map(t => <span key={t}>{t}</span>)}</div>
        <div className="lead-bars">
          <div className="lead-grid">{yTicks.map(t => <span key={t} />)}</div>
          {leadCounts.map(({ key, label, count, soft }) => (
            <div className="lead-col" key={key}>
              <div className="lead-bar-area">
                <div className={'lead-bar' + (soft ? ' soft' : '')} style={{ height: (count / yMax * 100) + '%' }}>
                  <span>{count}</span>
                </div>
              </div>
              <span className="lead-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section></div>
    <section className="card table-card"><header className="table-head compact"><h2>Klaim terbaru</h2><a href="/pengajuan" onClick={navigateLink}>Lihat pengajuan <ArrowRight size={13}/></a></header>
      <Table headings={['No. klaim','Tanggal masuk','Pemohon','Kendaraan','Status','Aksi']} widths={[15.1,13.8,16,16.9,15.6,22.6]} className="recent">
        {filteredClaims.map(c => <tr key={c.id}><td className="id">{c.id}</td><td>{c.submitted}</td><td className="applicant">{c.applicant}</td><td>{c.vehicle}</td><td><Badge status={c.decision.status}/></td><td>{inQueue(c) ? <DetailLink claim={c}/> : '—'}</td></tr>)}
        {!filteredClaims.length && <tr><td colSpan={6} className="empty">Tidak ada klaim dengan status {selectedLabel}.</td></tr>}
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
    <section className="card inbox-note"><span className="tile"><ShieldCheck/></span><div><b>Hanya klaim berstatus VALID</b><p>Klaim yang sudah diputuskan otomatis berpindah ke Claim History.</p></div></section>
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
