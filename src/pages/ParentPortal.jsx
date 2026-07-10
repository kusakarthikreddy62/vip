import { CalendarCheck, Wallet, ClipboardList, Award, MessageCircle, Bell } from 'lucide-react'
import { PageHeader, StatCard, Badge, Avatar } from '../components/ui/Primitives.jsx'
import { homework, examResults, announcements } from '../data/mockData.js'

export default function ParentPortal() {
  return (
    <div>
      <PageHeader
        eyebrow="Parent Portal"
        title="Sai Teja Varma's Progress"
        subtitle="ADM-2026-0142 · JEE-A Morning Batch"
        action={<button className="btn-gold"><MessageCircle size={16} /> Message Teacher</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={CalendarCheck} label="Attendance" value="96%" accent="royal" />
        <StatCard icon={Wallet} label="Fee Status" value="Paid" accent="gold" />
        <StatCard icon={ClipboardList} label="Pending Homework" value="2" accent="white" />
        <StatCard icon={Award} label="Latest Rank" value="#2" accent="white" />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center gap-3 mb-4">
            <Avatar name="Sai Teja Varma" size={44} />
            <div>
              <p className="font-semibold text-royal-900 dark:text-white">Sai Teja Varma</p>
              <p className="text-xs text-ink-400">IIT-JEE Foundation · Batch JEE-A Morning</p>
            </div>
          </div>
          <p className="label mb-2">Exam Results</p>
          <table className="table-shell">
            <thead><tr><th>Subject</th><th>Marks</th><th>Rank</th></tr></thead>
            <tbody>
              {examResults.map((r, i) => (
                <tr key={i}><td className="font-medium text-royal-900 dark:text-white">{r.subject}</td><td>{r.marks}/{r.total}</td><td>#{r.rank}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card p-5">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4 flex items-center gap-2"><ClipboardList size={18} className="text-royal-500" /> Homework Tracker</p>
          <div className="space-y-3">
            {homework.map((h) => (
              <div key={h.id} className="flex items-center justify-between border-b border-ink-100 dark:border-royal-800 pb-3 last:border-0">
                <div>
                  <p className="font-medium text-royal-900 dark:text-white text-sm">{h.title}</p>
                  <p className="text-xs text-ink-400">{h.subject}</p>
                </div>
                <Badge>Due {h.due}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 lg:col-span-2">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4 flex items-center gap-2"><Bell size={18} className="text-royal-500" /> Academy Notifications</p>
          <div className="grid md:grid-cols-3 gap-3">
            {announcements.map((a) => (
              <div key={a.id} className="rounded-xl border-l-2 border-gold-500 bg-royal-50/50 dark:bg-royal-800/30 p-3">
                <p className="text-sm font-semibold text-royal-900 dark:text-white">{a.title}</p>
                <p className="text-xs text-ink-400 mt-1 line-clamp-2">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
