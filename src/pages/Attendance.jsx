import { useState } from 'react'
import { QrCode, Fingerprint, CalendarCheck, Check, X, Clock3 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { PageHeader, StatCard, Avatar, Badge } from '../components/ui/Primitives.jsx'
import { students, batches, attendanceTrend } from '../data/mockData.js'

const marks = ['Present', 'Absent', 'Late']
const markStyle = {
  Present: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  Absent: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
  Late: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
}

export default function Attendance() {
  const [batch, setBatch] = useState(batches[0].name)
  const [records, setRecords] = useState(() => Object.fromEntries(students.map((s) => [s.id, 'Present'])))

  const setMark = (id, mark) => setRecords((r) => ({ ...r, [id]: mark }))
  const list = students.filter((s) => s.batch === batch)

  return (
    <div>
      <PageHeader
        eyebrow="Attendance"
        title="Daily Attendance"
        subtitle="Mark manually, via QR scan, or sync from your biometric device."
        action={
          <>
            <button className="btn-ghost"><QrCode size={16} /> QR Scan Mode</button>
            <button className="btn-ghost"><Fingerprint size={16} /> Biometric Sync</button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={CalendarCheck} label="Present Today" value="398" accent="royal" />
        <StatCard icon={X} label="Absent Today" value="24" positive={false} accent="white" />
        <StatCard icon={Clock3} label="Late Arrivals" value="9" accent="gold" />
        <StatCard icon={CalendarCheck} label="Overall Rate" value="93.4%" delta="+1.2%" deltaLabel="vs last week" accent="white" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">Mark Attendance</p>
            <select value={batch} onChange={(e) => setBatch(e.target.value)} className="input w-auto">
              {batches.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
            </select>
          </div>
          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {list.map((s) => (
              <div key={s.id} className="flex items-center justify-between border border-ink-100 dark:border-royal-800 rounded-xl px-3 py-2.5">
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} size={32} />
                  <div>
                    <p className="text-sm font-medium text-royal-900 dark:text-white">{s.name}</p>
                    <p className="text-xs text-ink-400 font-mono">{s.id}</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {marks.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMark(s.id, m)}
                      className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all ${records[s.id] === m ? markStyle[m] : 'text-ink-400 hover:bg-ink-50 dark:hover:bg-royal-800'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {list.length === 0 && <p className="text-sm text-ink-400 text-center py-8">No students in this batch.</p>}
          </div>
          <div className="flex justify-end mt-4">
            <button className="btn-gold"><Check size={16} /> Save Attendance</button>
          </div>
        </div>

        <div className="card p-5">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-1">Weekly Trend</p>
          <p className="text-xs text-ink-400 mb-4">Attendance %, all batches</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ebf0" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis hide domain={[70, 100]} />
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: 12, border: '1px solid #e9ebf0' }} />
              <Bar dataKey="present" fill="#1e3a8a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2 text-sm">
            <p className="label">Teacher Attendance Today</p>
            <div className="flex items-center justify-between"><span>Anil Prasad</span><Badge>Present</Badge></div>
            <div className="flex items-center justify-between"><span>Divya Nair</span><Badge>Present</Badge></div>
          </div>
        </div>
      </div>
    </div>
  )
}
