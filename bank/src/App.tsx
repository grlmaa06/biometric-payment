import { useEffect, useState } from 'react'

import TabBar from './components/TabBar'
import ViewSwitch, { type View } from './components/ViewSwitch'

import { api, type PublicUser } from './api'
import { type Tab } from './data'

import PosView from './pos/PosView'

import FacePaySetup from './screens/FacePaySetup'
import Home from './screens/Home'
import QRScan from './screens/QRScan'
import Services from './screens/Services'
import Transfer from './screens/Transfer'

type AuthMode = 'login' | 'register'

function AuthScreen({
  onLogin,
}: {
  onLogin: (user: PublicUser) => void
}) {
  const [mode, setMode] = useState<AuthMode>('login')

  const [name, setName] = useState('Gerelmaa')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    setError('')

    if (!name.trim()) {
      setError('Хэрэглэгчийн нэрээ оруулна уу.')
      return
    }

    if (!password) {
      setError('Нууц үгээ оруулна уу.')
      return
    }

    if (mode === 'register' && password !== confirmPassword) {
      setError('Нууц үг таарахгүй байна.')
      return
    }

    try {
      setLoading(true)

      const authenticate = mode === 'login' ? api.login : api.register
      const { user } = await authenticate(name.trim(), password)
      localStorage.setItem('tdb_facepay_user', JSON.stringify(user))
      onLogin(user)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Сервертэй холбогдож чадсангүй.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div
        className="relative h-[844px] w-full max-w-[390px] overflow-hidden text-white sm:rounded-[48px] sm:ring-8 sm:ring-black"
        style={{
          background:
            'radial-gradient(circle at 75% 10%, rgba(245,130,170,.42), transparent 32%), linear-gradient(160deg,#321a23 0%,#13090d 42%,#000 78%)',
        }}
      >
        <div className="absolute inset-0 opacity-40">
          <div className="absolute right-[-80px] top-[40px] h-[2px] w-[430px] rotate-[45deg] bg-pink-200 shadow-[0_0_20px_#f9a8d4]" />
          <div className="absolute right-[-110px] top-[90px] h-[2px] w-[430px] rotate-[45deg] bg-pink-200/40" />
        </div>

        <div className="relative z-10 flex h-full flex-col px-8 pt-8">

        <div
          aria-hidden="true"
          className="flex h-6 shrink-0 items-center justify-between px-1 text-white"
        >
          <span className="text-[16px] font-semibold leading-none tabular-nums">
            8:30
          </span>

          <div className="flex items-center gap-[6px]">
            <svg width="19" height="14" viewBox="0 0 19 14" fill="currentColor">
              <rect x="0.5" y="9.5" width="3" height="4" rx="1" />
              <rect x="5" y="7" width="3" height="6.5" rx="1" />
              <rect x="9.5" y="4" width="3" height="9.5" rx="1" />
              <rect x="14" y="1" width="3" height="12.5" rx="1" />
            </svg>

            <svg width="17" height="14" viewBox="0 0 17 14" fill="none">
              <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M1.3 4.3a11 11 0 0 1 14.4 0" />
                <path d="M3.8 7a7.2 7.2 0 0 1 9.4 0" />
                <path d="M6.1 9.6a3.7 3.7 0 0 1 4.8 0" />
              </g>
              <circle cx="8.5" cy="12.1" r="1" fill="currentColor" />
            </svg>

            <svg width="27" height="14" viewBox="0 0 27 14" fill="none">
              <rect
                x="0.75" y="1.25" width="22.5" height="11.5" rx="3.2"
                stroke="currentColor" strokeOpacity=".55"
              />
              <rect x="2.5" y="3" width="17" height="8" rx="1.6" fill="currentColor" />
              <path
                d="M25 5v4"
                stroke="currentColor" strokeOpacity=".55" strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

          <div className="mt-16 text-center">
            <div className="text-[44px] font-black text-[#ef83ad]">
              TDB
            </div>

            <div className="text-[12px] font-bold tracking-wide text-[#ef83ad]">
              ХУДАЛДАА ХӨГЖЛИЙН БАНК
            </div>
          </div>

          {mode === 'login' && (
            <>
              <div className="mt-16 flex justify-center">
                <div className="flex h-[145px] w-[145px] items-center justify-center rounded-full border-[3px] border-[#ef83ad]">
                  <div className="flex h-[132px] w-[132px] items-center justify-center rounded-full bg-[#ef83ad] text-[34px] text-black">
                    {name.trim().charAt(0).toUpperCase() || 'Г'}
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <div className="text-[26px] font-semibold">
                  {name.trim()
                    ? name.trim().toUpperCase()
                    : 'ГЭРЭЛМАА'}
                </div>

                <div className="mt-1 text-[16px] text-white/55">
                  Иргэн
                </div>
              </div>
            </>
          )}

          {mode === 'register' && (
            <div className="mt-16 text-center">
              <div className="text-[28px] font-semibold">
                Бүртгэл үүсгэх
              </div>

              <div className="mt-2 text-[14px] text-white/60">
                TDB Face Pay шинэ хэрэглэгч
              </div>
            </div>
          )}

          <div className="mt-12">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Хэрэглэгчийн нэр"
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-white/40"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Нууц үг"
              className="mt-4 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-white/40"
            />

            {mode === 'register' && (
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Нууц үг давтах"
                className="mt-4 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-white/40"
              />
            )}

            {error && (
              <div className="mt-4 rounded-xl bg-red-500/20 px-4 py-3 text-[13px] text-red-200">
                {error}
              </div>
            )}
          </div>

          <button
            onClick={submit}
            disabled={loading}
            className="mt-auto mb-6 w-full rounded-[22px] bg-[#ef83ad] py-4 text-[18px] font-semibold text-[#231217]"
          >
            {loading
              ? 'Уншиж байна...'
              : mode === 'login'
                ? 'Нэвтрэх'
                : 'Бүртгүүлэх'}
          </button>

          <button
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login')
              setError('')
            }}
            className="mb-10 text-center text-[15px] text-white/65"
          >
            {mode === 'login'
              ? 'Өөр хэрэглэгчээр нэвтрэх / Бүртгүүлэх'
              : 'Бүртгэлтэй юу? Нэвтрэх'}
          </button>

        </div>
      </div>
    </div>
  )
}

function BankApp({
  user,
  onOpenPos,
  onLogout,
}: {
  user: PublicUser
  onOpenPos: () => void
  onLogout: () => void
}) {
  const [tab, setTab] = useState<Tab>('home')
  const [facePayOpen, setFacePayOpen] = useState(false)
  const [homeKey, setHomeKey] = useState(0)

  const closeFacePay = () => {
    setFacePayOpen(false)
    setHomeKey((k) => k + 1)
  }

  return (
    <div className="flex h-full items-center justify-center sm:px-6 sm:pb-6">
      <div className="relative isolate h-full w-full max-w-[390px] overflow-hidden bg-black sm:h-[844px] sm:max-h-full sm:rounded-[48px] sm:shadow-[0_30px_80px_rgba(15,30,70,.35)] sm:ring-8 sm:ring-black">

        {tab === 'home' && !facePayOpen && (
          <Home
            key={homeKey}
            userName={user.name}
            balance={user.balance}
            facePayEnabled={Boolean(user.faceid?.enabled)}
            onOpenFacePay={() => setFacePayOpen(true)}
            onLogout={onLogout}
          />
        )}

        {tab === 'qr' && (
          <QRScan onBack={() => setTab('home')} />
        )}

        {tab === 'transfer' && <Transfer />}

        {tab === 'services' && (
          <Services
            onOpenFacePay={() => setFacePayOpen(true)}
          />
        )}

        {tab !== 'qr' && !facePayOpen && (
          <TabBar
            active={tab}
            onChange={setTab}
            glass={tab === 'home'}
          />
        )}

        {facePayOpen && (
          <FacePaySetup
            userName={user.name}
            onBack={closeFacePay}
            onTryPos={onOpenPos}
          />
        )}
      </div>
    </div>
  )
}

const viewFromHash = (): View =>
  window.location.hash === '#pos' ? 'pos' : 'bank'

export default function App() {
  const [view, setView] = useState<View>(viewFromHash)

  const [user, setUser] = useState<PublicUser | null>(() => {
    try {
      const stored = localStorage.getItem('tdb_facepay_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    const onHash = () => setView(viewFromHash())

    window.addEventListener('hashchange', onHash)

    return () =>
      window.removeEventListener('hashchange', onHash)
  }, [])

  const switchView = (next: View) => {
    const url =
      next === 'pos'
        ? '#pos'
        : window.location.pathname + window.location.search

    window.history.replaceState(null, '', url)
    setView(next)
  }

  const logout = () => {
    localStorage.removeItem('tdb_facepay_user')
    setUser(null)
    switchView('bank')
  }

  if (!user) {
    return <AuthScreen onLogin={setUser} />
  }

  return (
    <div className="flex h-full flex-col">
      <ViewSwitch
        view={view}
        onChange={switchView}
      />

      <main className="min-h-0 flex-1">
        {view === 'bank' ? (
          <BankApp
            user={user}
            onLogout={logout}
            onOpenPos={() => switchView('pos')}
          />
        ) : (
          <PosView />
        )}
      </main>
    </div>
  )
}