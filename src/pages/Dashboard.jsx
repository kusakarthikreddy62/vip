import { Users, UserPlus, Wallet, AlertCircle, CalendarCheck, FileClock, Briefcase, Megaphone, CheckCircle2, Circle } from 'lucide-react'
import { AreaChart, Area, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts'
import { PageHeader, StatCard, Badge } from '../components/ui/Primitives.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import {
  revenueByMonth, attendanceTrend, courseDistribution, announcements,
  tasks, upcomingExams, students, staff
} from '../data/mockData.js'

const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

export default function Dashboard() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const totalDues = students.reduce((sum, s) => sum + s.dues, 0)
  const newAdmissions = students.filter((s) => s.id.startsWith('ADM-2026')).length

  return (
    <div>
      <PageHeader
        eyebrow={t('dashboard')}
        title={`${t('welcome')}, ${user?.name?.split(' ')[0] || ''}`}
        subtitle="Here's what's happening across VIP eTechno Academy today."
        action={<button className="btn-gold">+ Quick Admission</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total Students" value={students.length + 420} delta="+4.2%" deltaLabel="vs last month" accent="royal" />
        <StatCard icon={UserPlus} label="New Admissions" value={newAdmissions} delta="+12" deltaLabel="this month" accent="gold" />
        <StatCard icon={Wallet} label="Fee Collected (MTD)" value={fmt(915000)} delta="+8.6%" deltaLabel="vs last month" accent="white" />
        <StatCard icon={AlertCircle} label="Pending Fees" value={fmt(totalDues + 58500)} delta="-2.1%" deltaLabel="vs last month" positive={false} accent="white" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={CalendarCheck} label="Today's Attendance" value="93.4%" accent="royal" />
        <StatCard icon={FileClock} label="Upcoming Exams" value={upcomingExams.length} accent="gold" />
        <StatCard icon={Briefcase} label="Staff on Duty" value={`${staff.filter(s=>['Teacher','Admin','Accountant','Counselor','Super Admin'].includes(s.role)).length}/8`} accent="white" />
        <StatCard icon={Megaphone} label="Active Announcements" value={announcements.length} accent="white" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2 card p-5 animate-fadeUp">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">Revenue &amp; Expenses</p>
              <p className="text-xs text-ink-400">Last 6 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueByMonth}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4af37" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ebf0" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ borderRadius: 12, border: '1px solid #e9ebf0' }} />
              <Legend />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#1e3a8a" fill="url(#rev)" strokeWidth={2.5} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#d4af37" fill="url(#exp)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5 animate-fadeUp">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-1">Course Distribution</p>
          <p className="text-xs text-ink-400 mb-4">Enrolled students by course</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={courseDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                {courseDistribution.map((c, i) => <Cell key={i} fill={c.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {courseDistribution.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-ink-600 dark:text-ink-100"><span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}</span>
                <span className="font-semibold text-royal-900 dark:text-white">{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="card p-5 animate-fadeUp">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-1">Attendance Summary</p>
          <p className="text-xs text-ink-400 mb-4">This week, all batches</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ebf0" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis hide domain={[70, 100]} />
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: 12, border: '1px solid #e9ebf0' }} />
              <Line type="monotone" dataKey="present" stroke="#1e3a8a" strokeWidth={3} dot={{ r: 4, fill: '#d4af37' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5 animate-fadeUp">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-3">Daily Tasks</p>
          <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-start gap-2.5">
                {task.done ? <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0" /> : <Circle size={18} className="text-ink-300 mt-0.5 shrink-0" />}
                <div className="min-w-0">
                  <p className={`text-sm font-medium ${task.done ? 'line-through text-ink-400' : 'text-royal-900 dark:text-white'}`}>{task.title}</p>
                  <p className="text-xs text-ink-400">{task.owner} · {task.due}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 animate-fadeUp">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-3">Announcements</p>
          <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
            {announcements.map((a) => (
              <div key={a.id} className="border-l-2 border-gold-500 pl-3">
                <p className="text-sm font-semibold text-royal-900 dark:text-white">{a.title}</p>
                <p className="text-xs text-ink-400 line-clamp-2">{a.body}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge>{a.audience}</Badge>
                  <span className="text-[11px] text-ink-400">{a.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
