import { useEffect, useState, useSyncExternalStore } from 'react'
import { ChevronDown, History, Inbox, LayoutDashboard, LogOut, UserRound } from 'lucide-react'
import Login from './Login'
import { Dashboard, HistoryPage, InboxPage } from './Lists'
import Detail from './Detail'
import Profile from './Profile'
import { Brand } from './ui'
import { applyDecision, demoAccount, initialClaims, inQueue } from './fixtures'
import { currentRoute, navigate, navigateLink, subscribeRoute } from './router'
import type { Finalize } from './types'
import './App.css'

const workspaceNav = [
  { path: 'dashboard', title: 'Dashboard', icon: LayoutDashboard },
  { path: 'pengajuan', title: 'Claim Inbox', icon: Inbox },
  { path: 'riwayat', title: 'Claim History', icon: History },
]
const accountNav = [
  { path: 'profil', title: 'Profile', icon: UserRound },
]
const navigation = [...workspaceNav, ...accountNav]

export default function App() {
  const [signedIn, setSignedIn] = useState(() => sessionStorage.getItem('pic-demo-session') === '1')
  const [claims, setClaims] = useState(initialClaims)
  const [notice, setNotice] = useState('')
  const route = useSyncExternalStore(subscribeRoute, currentRoute)
  const selected = route.startsWith('klaim/') ? claims.find(c => c.id === route.slice(6) && c.detail) : undefined
  const page = selected ? 'pengajuan' : navigation.find(n => n.path === route)?.path ?? 'dashboard'
  const title = selected ? 'Detail Claim' : navigation.find(n => n.path === page)!.title
  useEffect(() => {
    document.title = (signedIn ? title : 'Masuk') + ' · E-Claim'
    window.scrollTo(0, 0)
  }, [route, signedIn, title])
  useEffect(() => {
    if (!signedIn && location.pathname !== '/login') navigate('/login', true)
    else if (signedIn && (location.pathname === '/' || location.pathname === '/login')) navigate('/dashboard', true)
  }, [signedIn, route])
  useEffect(() => subscribeRoute(() => {
    if (currentRoute() !== 'riwayat') setNotice('')
  }), [])

  const finalize: Finalize = (id, decision) => {
    if (!claims.some(c => c.id === id && inQueue(c))) return
    setClaims(previous => previous.map(c => c.id === id && inQueue(c) ? applyDecision(c, decision) : c))
    setNotice(id + (decision.status === 'APPROVED' ? ' diteruskan ke Validator untuk proses Cetak SPK.' : ' dikembalikan ke Validator untuk validasi ulang beserta catatan PIC.'))
    navigate('/riwayat')
  }

  const logout = () => {
    sessionStorage.removeItem('pic-demo-session')
    setSignedIn(false)
    setNotice('')
    navigate('/login')
  }

  if (!signedIn) return <Login login={remember => {
    if (remember) sessionStorage.setItem('pic-demo-session', '1')
    navigate('/dashboard')
    setSignedIn(true)
  }} />
  return <div className={'shell ' + (page === 'dashboard' ? 'dashboard-shell' : '')}>
    <aside className="sidebar"><Brand/><nav aria-label="Workspace"><span className="small-label">Workspace</span>
      {workspaceNav.map(({ path, title: label, icon: Icon }) => <a key={path} href={'/' + path} onClick={navigateLink} className={page === path ? 'active' : ''} aria-current={page === path ? 'page' : undefined}><Icon/>{label}</a>)}
      <span className="small-label nav-group">Account</span>
      {accountNav.map(({ path, title: label, icon: Icon }) => <a key={path} href={'/' + path} onClick={navigateLink} className={page === path ? 'active' : ''} aria-current={page === path ? 'page' : undefined}><Icon/>{label}</a>)}
      <button onClick={logout}><LogOut/>Logout</button>
    </nav>
    <div className="account"><div className="identity"><span className="tile gray"><UserRound/></span><div><b>{demoAccount.name}</b><small>{demoAccount.role}</small></div></div>
    </div></aside>
    <div className="workspace">
      <header className="topbar">
        <div>Insurance Portal <span>/</span> <b>{title}</b></div>
        <a className="topbar-user" href="/profil" onClick={navigateLink} aria-label={'Profil ' + demoAccount.name}>
          <span className="user-avatar"><UserRound size={19} /></span>
          <span className="user-info"><b>{demoAccount.name}</b><small>{demoAccount.role}</small></span>
          <ChevronDown className="user-chevron" size={14} />
        </a>
      </header>
      <main className="workspace-content">
        {selected && selected.detail ? <Detail key={selected.id} claim={selected} detail={selected.detail} finalize={finalize}/> :
          page === 'pengajuan' ? <InboxPage claims={claims}/> :
          page === 'riwayat' ? <HistoryPage claims={claims} notice={notice}/> :
          page === 'profil' ? <Profile logout={logout}/> : <Dashboard claims={claims}/>}
      </main>
    </div>
  </div>
}
