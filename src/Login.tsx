import { ArrowRight, Check, Eye, EyeOff, FileText, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Brand } from './ui'
import { demoAccount } from './fixtures'

const steps = [
  { icon: ShieldCheck, title: 'Validasi dokumen', text: 'Validator memeriksa kelengkapan.' },
  { icon: FileText, title: 'Tinjau pengajuan', text: 'PIC menilai bukti dan menetapkan keputusan.' },
  { icon: Check, title: 'Teruskan keputusan', text: 'Validator menerima hasil dan catatan PIC.' },
]

export default function Login({ login }: { login: (remember: boolean) => void }) {
  const [username, setUsername] = useState(demoAccount.username)
  const [password, setPassword] = useState(demoAccount.password)
  const [visible, setVisible] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  return <main className="login">
    <section className="login-left"><div className="login-content">
      <Brand />
      <form onSubmit={event => {
        event.preventDefault()
        if (username.trim() === demoAccount.username && password === demoAccount.password) login(remember)
        else setError('Username atau password salah.')
      }}>
        <span className="eyebrow">Akses PIC Insurance</span>
        <h1>Masuk ke E-Claim</h1><p>Masuk untuk meninjau dan memutuskan klaim kendaraan.</p>
        <label htmlFor="username">Username</label>
        <input id="username" autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} />
        <label htmlFor="password">Password</label>
        <div className="password-input"><input id="password" type={visible ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
          <button type="button" aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff /> : <Eye />}</button></div>
        <div className="remember"><label><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Ingat saya</label>
          <button type="button" className="text-button" disabled title="Pemulihan password belum tersedia dalam demo">Lupa password?</button></div>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn primary login-submit">Masuk <ArrowRight /></button>
        <small className="secure"><LockKeyhole size={14} /> Akses khusus pengguna internal.</small>
      </form>
    </div></section>
    <section className="login-right"><div className="rings" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <div className="login-story"><span className="portal-tag"><ShieldCheck size={15}/> Portal PIC Insurance</span>
        <h2>Kelola klaim.<br/>Putuskan dengan yakin.</h2><p>Tinjau bukti, cek hasil validasi, dan teruskan keputusan klaim kendaraan dari satu portal.</p>
        <div className="steps"><header><strong>Alur penanganan klaim</strong><small>Validator → PIC → Validator</small></header>
          {steps.map(({ icon: Icon, title, text }, index) => <div className="step" key={title}><span className="tile"><Icon /></span><div><b>{title}</b><small>{text}</small></div><strong>0{index + 1}</strong></div>)}
        </div>
      </div>
    </section>
  </main>
}
