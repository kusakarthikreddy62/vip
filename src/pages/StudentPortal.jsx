import { GraduationCap, CalendarCheck, Wallet, FileBox, ClipboardList, Award, QrCode } from 'lucide-react'
import { PageHeader, StatCard, Badge } from '../components/ui/Primitives.jsx'
import { homework, studyMaterials, upcomingExams, examResults } from '../data/mockData.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function StudentPortal() {
  const { user } = useAuth()
  return (
    <div>
      <PageHeader
        eyebrow="Student Portal"
        title={`Hello, ${user?.name?.split(' ')[0] || 'Student'}`}
        subtitle="Admission No. ADM-2026-0142 · JEE-A Morning Batch"
        action={<button className="btn-ghost"><QrCode size={16} /> My QR ID Card</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={CalendarCheck} label="My Attendance" value="96%" accent="royal" />
        <StatCard icon={Wallet} label="Fee Balance" value="₹0" accent="gold" />
        <StatCard icon={ClipboardList} label="Pending Homework" value="2" accent="white" />
        <StatCard icon={Award} label="Latest Rank" value="#2" accent="white" />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4 flex items-center gap-2"><ClipboardList size={18} className="text-royal-500" /> Homework</p>
          <div className="space-y-3">
            {homework.map((h) => (
              <div key={h.id} className="flex items-center justify-between border-b border-ink-100 dark:border-royal-800 pb-3 last:border-0">
                <div>
                  <p className="font-medium text-royal-900 dark:text-white text-sm">{h.title}</p>
                  <p className="text-xs text-ink-400">{h.subject} · {h.teacher}</p>
                </div>
                <Badge>Due {h.due}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4 flex items-center gap-2"><Award size={18} className="text-royal-500" /> Exam Results</p>
          <table className="table-shell">
            <thead><tr><th>Subject</th><th>Marks</th><th>Rank</th></tr></thead>
            <tbody>
              {examResults.map((r, i) => (
                <tr key={i}><td className="font-medium text-royal-900 dark:text-white">{r.subject}</td><td>{r.marks}/{r.total}</td><td>#{r.rank}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="label mt-4 mb-2">Upcoming Exams</p>
          {upcomingExams.slice(0, 2).map((e) => (
            <div key={e.id} className="flex items-center justify-between text-sm py-1.5">
              <span>{e.name}</span>
              <Badge>{e.date}</Badge>
            </div>
          ))}
        </div>

        <div className="card p-5 lg:col-span-2">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4 flex items-center gap-2"><FileBox size={18} className="text-royal-500" /> Study Materials</p>
          <div className="grid md:grid-cols-3 gap-3">
            {studyMaterials.map((m) => (
              <div key={m.id} className="rounded-xl border border-ink-100 dark:border-royal-800 p-4 hover:shadow-card transition-all">
                <p className="font-medium text-sm text-royal-900 dark:text-white">{m.title}</p>
                <p className="text-xs text-ink-400 mt-1">{m.subject}</p>
                <Badge>{m.type}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
