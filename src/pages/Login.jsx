import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, Lock, Mail, ShieldCheck, KeyRound } from 'lucide-react'
import { useAuth, ROLES } from '../context/AuthContext.jsx'
import { homeForRole } from '../data/navConfig.js'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('Super Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otpStage, setOtpStage] = useState(false)
  const [otp, setOtp] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!otpStage) {
      setOtpStage(true)
      return
    }
    login({ role })
    navigate(homeForRole[role])
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-ink-50 dark:bg-royal-950">
      {/* Brand panel */}
      <div className="hidden lg:flex flex-col justify-between bg-royal-gradient text-white p-12 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="seal h-12 w-12 font-display font-bold text-xl">V</div>
          <div>
            <p className="font-display text-xl font-semibold">VIP eTechno Academy</p>
            <p className="text-xs tracking-widest text-gold-300 uppercase">Coaching Centre CRM</p>
          </div>
        </div>

        <div className="relative max-w-md">
          <p className="font-display text-4xl leading-tight font-semibold">
            Where discipline meets distinction.
          </p>
          <p className="mt-4 text-royal-100/80">
            One connected platform for admissions, academics, fees and communication —
            trusted by administrators, teachers, students and parents alike.
          </p>
          <div className="mt-8 flex items-center gap-6 text-sm">
            <div>
              <p className="font-display text-2xl font-semibold text-gold-300">428+</p>
              <p className="text-royal-100/70">Active Students</p>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div>
              <p className="font-display text-2xl font-semibold text-gold-300">14</p>
              <p className="text-royal-100/70">Batches Running</p>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div>
              <p className="font-display text-2xl font-semibold text-gold-300">3</p>
              <p className="text-royal-100/70">Branches</p>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-royal-100/60">Secured with JWT authentication &amp; role-based access control.</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm animate-fadeUp">
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="seal h-11 w-11 font-display font-bold text-lg">V</div>
            <div>
              <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">VIP eTechno Academy</p>
              <p className="text-[11px] tracking-widest text-royal-500 uppercase">Coaching Centre CRM</p>
            </div>
          </div>

          <h1 className="font-display text-2xl font-semibold text-royal-900 dark:text-white">
            {otpStage ? 'Verify OTP' : 'Sign in to your account'}
          </h1>
          <p className="text-sm text-ink-400 mt-1.5 mb-6">
            {otpStage ? `We sent a 6-digit code to ${email || 'your registered mobile'}.` : 'Enter your credentials to access the dashboard.'}
          </p>

          {!otpStage ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label mb-1.5 block">Login as</label>
                <select value={role} onChange={(e) => setRole(e.target.value)} className="input">
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="label mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@vipetechno.edu"
                    className="input pl-9"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="label mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input pl-9"
                    required
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-ink-400">
                  <input type="checkbox" className="rounded border-ink-100" /> Remember me
                </label>
                <a href="#" className="text-royal-600 dark:text-gold-400 font-semibold">Forgot password?</a>
              </div>
              <button type="submit" className="btn-gold w-full justify-center">
                <ShieldCheck size={16} /> Continue securely
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label mb-1.5 block">One-Time Password</label>
                <div className="relative">
                  <KeyRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="6-digit code"
                    maxLength={6}
                    className="input pl-9 tracking-[0.5em] font-mono"
                  />
                </div>
              </div>
              <button type="submit" className="btn-gold w-full justify-center">Verify &amp; Sign in</button>
              <button type="button" onClick={() => setOtpStage(false)} className="btn-ghost w-full justify-center">Back</button>
            </form>
          )}

          <div className="mt-8 flex items-center gap-3 text-xs text-ink-400">
            <GraduationCap size={14} />
            Demo mode: any credentials work — role decides the dashboard shown.
          </div>
        </div>
      </div>
    </div>
  )
}
