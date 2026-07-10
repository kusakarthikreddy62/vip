import { useState } from 'react'
import { BookOpen, Layers, ClipboardList, FileBox, GraduationCap } from 'lucide-react'
import { PageHeader, Badge } from '../components/ui/Primitives.jsx'
import { courses, batches, homework, upcomingExams, studyMaterials, examResults } from '../data/mockData.js'

const tabs = [
  { key: 'courses', label: 'Courses & Batches', icon: BookOpen },
  { key: 'homework', label: 'Homework & Assignments', icon: ClipboardList },
  { key: 'exams', label: 'Exams & Results', icon: GraduationCap },
  { key: 'materials', label: 'Study Materials', icon: FileBox }
]

export default function Academics() {
  const [tab, setTab] = useState('courses')

  return (
    <div>
      <PageHeader eyebrow="Academics" title="Courses, Batches &amp; Exams" subtitle="Everything academic — timetables, homework, marks and study resources." />

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${tab === t.key ? 'bg-royal-600 text-white shadow-card' : 'bg-white dark:bg-royal-900 text-ink-600 dark:text-ink-100 border border-ink-100 dark:border-royal-800'}`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'courses' && (
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="card p-5">
            <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4 flex items-center gap-2"><BookOpen size={18} className="text-royal-500" /> Courses</p>
            <div className="space-y-3">
              {courses.map((c) => (
                <div key={c.id} className="flex items-center justify-between border-b border-ink-100 dark:border-royal-800 pb-3 last:border-0">
                  <div>
                    <p className="font-medium text-royal-900 dark:text-white">{c.name}</p>
                    <p className="text-xs text-ink-400">{c.duration} · {c.batches} batches</p>
                  </div>
                  <Badge>{c.students} students</Badge>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4 flex items-center gap-2"><Layers size={18} className="text-royal-500" /> Batches &amp; Timetable</p>
            <div className="space-y-3">
              {batches.map((b) => (
                <div key={b.id} className="border-b border-ink-100 dark:border-royal-800 pb-3 last:border-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-royal-900 dark:text-white">{b.name}</p>
                    <span className="text-xs text-ink-400">{b.students} students</span>
                  </div>
                  <p className="text-xs text-ink-400 mt-0.5">{b.course} · {b.teacher}</p>
                  <p className="text-xs text-royal-600 dark:text-gold-400 font-semibold mt-1">{b.time} · {b.room}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'homework' && (
        <div className="card overflow-x-auto">
          <table className="table-shell min-w-[700px]">
            <thead><tr><th>Title</th><th>Subject</th><th>Batch</th><th>Teacher</th><th>Due Date</th></tr></thead>
            <tbody>
              {homework.map((h) => (
                <tr key={h.id}>
                  <td className="font-medium text-royal-900 dark:text-white">{h.title}</td>
                  <td>{h.subject}</td>
                  <td>{h.batch}</td>
                  <td>{h.teacher}</td>
                  <td>{h.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'exams' && (
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="card p-5">
            <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Upcoming Exams</p>
            <div className="space-y-3">
              {upcomingExams.map((e) => (
                <div key={e.id} className="flex items-center justify-between border-b border-ink-100 dark:border-royal-800 pb-3 last:border-0">
                  <div>
                    <p className="font-medium text-royal-900 dark:text-white">{e.name}</p>
                    <p className="text-xs text-ink-400">{e.batch} · {e.type}</p>
                  </div>
                  <Badge>{e.date}</Badge>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Marks Entry — JEE Grand Test 3</p>
            <table className="table-shell">
              <thead><tr><th>Subject</th><th>Marks</th><th>Rank</th></tr></thead>
              <tbody>
                {examResults.map((r, i) => (
                  <tr key={i}>
                    <td className="font-medium text-royal-900 dark:text-white">{r.subject}</td>
                    <td>{r.marks}/{r.total}</td>
                    <td>#{r.rank}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'materials' && (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {studyMaterials.map((m) => (
            <div key={m.id} className="card p-5 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
              <div className="h-10 w-10 rounded-xl bg-royal-50 dark:bg-royal-800 grid place-items-center text-royal-600 dark:text-gold-400 mb-3">
                <FileBox size={18} />
              </div>
              <p className="font-semibold text-royal-900 dark:text-white text-sm">{m.title}</p>
              <p className="text-xs text-ink-400 mt-1">{m.subject} · {m.course}</p>
              <Badge>{m.type}</Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
