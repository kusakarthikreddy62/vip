import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export function PageHeader({ eyebrow, title, subtitle, action }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 animate-fadeUp">
      <div>
        {eyebrow && <p className="label text-royal-500 dark:text-gold-400 mb-1.5">{eyebrow}</p>}
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-royal-900 dark:text-white">{title}</h1>
        {subtitle && <p className="text-sm text-ink-400 mt-1.5 max-w-2xl">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  )
}

export function StatCard({ icon: Icon, label, value, delta, deltaLabel, positive = true, accent = 'royal' }) {
  const accents = {
    royal: 'bg-royal-600 text-white',
    gold: 'bg-gold-gradient text-royal-900',
    white: 'bg-white dark:bg-royal-800 text-royal-600 dark:text-gold-400 border border-ink-100 dark:border-royal-700'
  }
  return (
    <div className="card p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 animate-fadeUp">
      <div className="flex items-start justify-between">
        <div>
          <p className="label mb-2">{label}</p>
          <p className="font-display text-2xl font-semibold text-royal-900 dark:text-white">{value}</p>
        </div>
        <div className={`h-11 w-11 rounded-xl grid place-items-center ${accents[accent]}`}>
          <Icon size={20} strokeWidth={2} />
        </div>
      </div>
      {delta && (
        <div className="mt-3 flex items-center gap-1 text-xs font-semibold">
          <span className={`inline-flex items-center gap-0.5 ${positive ? 'text-emerald-600' : 'text-rose-600'}`}>
            {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {delta}
          </span>
          <span className="text-ink-400 font-normal">{deltaLabel}</span>
        </div>
      )}
    </div>
  )
}

const badgeStyles = {
  Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  Alumni: 'bg-ink-100 text-ink-600 dark:bg-royal-800 dark:text-ink-100',
  Paid: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  Pending: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  Overdue: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
  Delivered: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  'New Inquiry': 'bg-royal-50 text-royal-700 dark:bg-royal-800 dark:text-royal-200',
  'Follow-up': 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  'Demo Scheduled': 'bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300',
  Converted: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
}

export function Badge({ children }) {
  const style = badgeStyles[children] || 'bg-ink-100 text-ink-600 dark:bg-royal-800 dark:text-ink-100'
  return <span className={`badge ${style}`}>{children}</span>
}

export function Avatar({ name, color = '#1e3a8a', size = 36 }) {
  const initials = name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
  return (
    <div
      className="rounded-full grid place-items-center font-semibold text-white shrink-0 ring-2 ring-white dark:ring-royal-900"
      style={{ background: color, width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Search...' }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="input max-w-xs"
    />
  )
}

export function EmptyState({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      {Icon && <div className="h-14 w-14 rounded-2xl bg-royal-50 dark:bg-royal-800 grid place-items-center text-royal-500 mb-4"><Icon size={26} /></div>}
      <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">{title}</p>
      {subtitle && <p className="text-sm text-ink-400 mt-1 max-w-sm">{subtitle}</p>}
    </div>
  )
}

export function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-royal-950/60 backdrop-blur-sm animate-fadeUp" onClick={onClose} />
      <div className="relative w-full max-w-lg card p-6 animate-fadeUp">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold text-royal-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="text-ink-400 hover:text-royal-600 text-xl leading-none">&times;</button>
        </div>
        <div>{children}</div>
        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  )
}
