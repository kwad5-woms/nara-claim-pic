import { ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import { demoAccount } from './fixtures'

export default function Login({ login }: { login: (remember: boolean) => void }) {
  const [username, setUsername] = useState(demoAccount.username)
  const [password, setPassword] = useState(demoAccount.password)
  const [visible, setVisible] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  return <main className="login">
    <section className="login-left"><div className="login-content">
      <div className="login-brand">
        <img src="/logo-naramob-wide.png" alt="NARAMOB" />
        <small>Insurance Portal</small>
      </div>
      <form onSubmit={event => {
        event.preventDefault()
        if (username.trim() === demoAccount.username && password === demoAccount.password) login(remember)
        else setError('Username atau password salah.')
      }}>
        <h1>Selamat Datang</h1><p>Masuk untuk meninjau dan memutuskan klaim kendaraan.</p>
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
  </main>
}
