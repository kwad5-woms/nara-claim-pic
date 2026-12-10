import { LogOut, UserRound } from 'lucide-react'
import { demoAccount } from './fixtures'
import { Heading } from './ui'

export default function Profile({ logout }: { logout: () => void }) {
  const fields = [
    { label: 'Username', value: demoAccount.username },
    { label: 'Peran', value: demoAccount.role },
    { label: 'Status akun', value: demoAccount.status },
  ]

  return <>
    <Heading
      eyebrow="Pengaturan akun"
      title="Profil"
      text="Kelola sesi dan lihat informasi akun PIC Insurance."
    />
    <div className="profile-stack">
      <section className="card profile-card">
        <div className="profile-header">
          <span className="profile-avatar" aria-hidden="true">
            <UserRound size={22} strokeWidth={2} />
          </span>
          <div>
            <h2>{demoAccount.name}</h2>
            <p>{demoAccount.role}</p>
          </div>
        </div>
        <hr />
        <dl className="profile-meta">
          {fields.map(({ label, value }) => (
            <div className="field" key={label}>
              <dt className="small-label">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="card session-card">
        <h2>Sesi portal</h2>
        <p>Keluar dari akun untuk kembali ke halaman masuk.</p>
        <button className="btn" onClick={logout}>
          <LogOut size={16} />
          Keluar dari akun
        </button>
      </section>
    </div>
  </>
}
