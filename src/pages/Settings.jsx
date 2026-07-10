import { useState } from 'react'
import { Building2, Users2, ShieldCheck, DatabaseBackup, CalendarRange, Palette, ClipboardList } from 'lucide-react'
import { PageHeader, Badge } from '../components/ui/Primitives.jsx'
import { branches, auditLogs } from '../data/mockData.js'
import { useTheme } from '../context/ThemeContext.jsx'

const tabs = [
  { key: 'academy', label: 'Academy Info', icon: Building2 },
  { key: 'branches', label: 'Branches', icon: Building2 },
  { key: 'permissions', label: 'User Permissions', icon: Users2 },
  { key: 'backup', label: 'Backup & Restore', icon: DatabaseBackup },
  { key: 'year', label: 'Academic Year', icon: CalendarRange },
  { key: 'branding', label: 'Branding', icon: Palette },
  { key: 'audit', label: 'Audit Logs', icon: ClipboardList }
]

export default function Settings() {
  const [tab, setTab] = useState('academy')
  const { dark, toggle } = useTheme()

  return (
    <div>
      <PageHeader eyebrow="Settings" title="System Settings" subtitle="Configure your academy, branches, permissions and security preferences." />

      <div className="grid lg:grid-cols-[220px_1fr] gap-5">
        <div className="card p-2 h-fit">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${tab === t.key ? 'bg-royal-600 text-white' : 'text-ink-600 dark:text-ink-100 hover:bg-ink-50 dark:hover:bg-royal-800'}`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        <div className="card p-6">
          {tab === 'academy' && (
            <div className="space-y-4 max-w-lg">
              <div><label className="label mb-1.5 block">Academy Name</label><input className="input" defaultValue="VIP eTechno Academy" /></div>
              <div><label className="label mb-1.5 block">Registered Address</label><input className="input" defaultValue="Kukatpally, Hyderabad, Telangana" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label mb-1.5 block">Contact Email</label><input className="input" defaultValue="info@vipetechno.edu" /></div>
                <div><label className="label mb-1.5 block">Contact Phone</label><input className="input" defaultValue="+91 90000 00000" /></div>
              </div>
              <button className="btn-gold">Save Changes</button>
            </div>
          )}

          {tab === 'branches' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center mb-2">
                <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">Multi-Branch Support</p>
                <button className="btn-ghost">+ Add Branch</button>
              </div>
              {branches.map((b) => (
                <div key={b.id} className="flex items-center justify-between border border-ink-100 dark:border-royal-800 rounded-xl p-4">
                  <div>
                    <p className="font-medium text-royal-900 dark:text-white">{b.name}</p>
                    <p className="text-xs text-ink-400">{b.city}</p>
                  </div>
                  <div className="flex gap-4 text-xs text-ink-400">
                    <span>{b.students} students</span>
                    <span>{b.staff} staff</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'permissions' && (
            <div>
              <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Role-Based Access Control</p>
              <table className="table-shell">
                <thead><tr><th>Module</th><th>Admin</th><th>Teacher</th><th>Counselor</th><th>Accountant</th></tr></thead>
                <tbody>
                  {['Students', 'Fees', 'Attendance', 'Reports', 'Settings'].map((m) => (
                    <tr key={m}>
                      <td className="font-medium text-royal-900 dark:text-white">{m}</td>
                      {[0, 1, 2, 3].map((i) => (
                        <td key={i}><input type="checkbox" defaultChecked={i < 2} className="rounded border-ink-100" /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-ink-400 mt-4 flex items-center gap-1.5"><ShieldCheck size={13} /> Enforced server-side via JWT claims and Express middleware.</p>
            </div>
          )}

          {tab === 'backup' && (
            <div className="max-w-md">
              <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-2">Backup &amp; Restore</p>
              <p className="text-sm text-ink-400 mb-4">Automated nightly backups to encrypted cloud storage.</p>
              <div className="flex items-center justify-between border border-ink-100 dark:border-royal-800 rounded-xl p-4 mb-3">
                <div><p className="text-sm font-medium text-royal-900 dark:text-white">Last Backup</p><p className="text-xs text-ink-400">Today, 3:00 AM</p></div>
                <Badge>Success</Badge>
              </div>
              <div className="flex gap-2">
                <button className="btn-primary">Backup Now</button>
                <button className="btn-ghost">Restore</button>
              </div>
            </div>
          )}

          {tab === 'year' && (
            <div className="max-w-md space-y-4">
              <div><label className="label mb-1.5 block">Current Academic Year</label><input className="input" defaultValue="2026 - 2027" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label mb-1.5 block">Start Date</label><input type="date" className="input" defaultValue="2026-06-01" /></div>
                <div><label className="label mb-1.5 block">End Date</label><input type="date" className="input" defaultValue="2027-04-30" /></div>
              </div>
              <button className="btn-gold">Update Academic Year</button>
            </div>
          )}

          {tab === 'branding' && (
            <div className="max-w-md space-y-4">
              <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-2">Theme</p>
              <div className="flex items-center gap-3">
                {['#1e3a8a', '#ffffff', '#d4af37'].map((c) => (
                  <div key={c} className="h-12 w-12 rounded-xl border border-ink-100 dark:border-royal-800" style={{ background: c }} />
                ))}
                <p className="text-sm text-ink-400">Royal Blue · White · Gold</p>
              </div>
              <div className="flex items-center justify-between border border-ink-100 dark:border-royal-800 rounded-xl p-4">
                <p className="text-sm font-medium text-royal-900 dark:text-white">Dark Mode</p>
                <button onClick={toggle} className={`w-11 h-6 rounded-full transition-all ${dark ? 'bg-royal-600' : 'bg-ink-100'} relative`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${dark ? 'left-5' : 'left-0.5'}`} />
                </button>
              </div>
            </div>
          )}

          {tab === 'audit' && (
            <div>
              <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Audit Logs</p>
              <div className="space-y-3">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-start justify-between border-b border-ink-100 dark:border-royal-800 pb-3 last:border-0 text-sm">
                    <div>
                      <p className="text-royal-900 dark:text-white font-medium">{log.action}</p>
                      <p className="text-xs text-ink-400">by {log.user}</p>
                    </div>
                    <span className="text-xs text-ink-400 whitespace-nowrap">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
