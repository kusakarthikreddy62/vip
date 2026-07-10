import { useState } from 'react'
import { Plus, Phone, CalendarClock, TrendingUp } from 'lucide-react'
import { PageHeader, Badge, StatCard, Modal } from '../components/ui/Primitives.jsx'
import { leads } from '../data/mockData.js'
import { Users, UserCheck, Clock, Target } from 'lucide-react'

const stages = ['New Inquiry', 'Follow-up', 'Demo Scheduled', 'Converted']

export default function Admissions() {
  const [addOpen, setAddOpen] = useState(false)

  const countByStage = (stage) => leads.filter((l) => l.stage === stage).length

  return (
    <div>
      <PageHeader
        eyebrow="Admission Module"
        title="Inquiries &amp; Lead Tracking"
        subtitle="Track every inquiry from first contact to admission conversion."
        action={<button className="btn-gold" onClick={() => setAddOpen(true)}><Plus size={16} /> New Inquiry</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total Leads" value={leads.length + 42} accent="royal" />
        <StatCard icon={Clock} label="Pending Follow-ups" value={countByStage('Follow-up') + 6} accent="gold" />
        <StatCard icon={CalendarClock} label="Demos This Week" value={countByStage('Demo Scheduled') + 3} accent="white" />
        <StatCard icon={Target} label="Conversion Rate" value="38%" delta="+3.5%" deltaLabel="vs last month" accent="white" />
      </div>

      {/* Kanban style pipeline */}
      <div className="grid md:grid-cols-4 gap-4">
        {stages.map((stage) => (
          <div key={stage} className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-sm text-royal-900 dark:text-white">{stage}</p>
              <span className="text-xs font-bold text-royal-600 dark:text-gold-400 bg-royal-50 dark:bg-royal-800 rounded-full px-2 py-0.5">
                {leads.filter((l) => l.stage === stage).length}
              </span>
            </div>
            <div className="space-y-2.5">
              {leads.filter((l) => l.stage === stage).map((lead) => (
                <div key={lead.id} className="rounded-xl border border-ink-100 dark:border-royal-800 p-3 hover:shadow-card hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                  <p className="text-sm font-semibold text-royal-900 dark:text-white">{lead.name}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{lead.course}</p>
                  <div className="flex items-center justify-between mt-2.5">
                    <span className="flex items-center gap-1 text-[11px] text-ink-400"><Phone size={11} />{lead.phone}</span>
                    <Badge>{lead.source}</Badge>
                  </div>
                  {lead.nextFollowUp !== '-' && (
                    <p className="text-[11px] text-gold-600 dark:text-gold-400 font-semibold mt-2 flex items-center gap-1">
                      <CalendarClock size={11} /> Follow up: {lead.nextFollowUp}
                    </p>
                  )}
                </div>
              ))}
              {leads.filter((l) => l.stage === stage).length === 0 && (
                <p className="text-xs text-ink-400 text-center py-6">No leads here yet</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5 mt-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-royal-600 dark:text-gold-400" />
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">Admission Conversion Tracking</p>
        </div>
        <table className="table-shell">
          <thead>
            <tr><th>Lead</th><th>Course</th><th>Counselor</th><th>Source</th><th>Stage</th></tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id}>
                <td className="font-medium text-royal-900 dark:text-white">{l.name}</td>
                <td>{l.course}</td>
                <td>{l.counselor}</td>
                <td>{l.source}</td>
                <td><Badge>{l.stage}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Log New Inquiry"
        footer={<><button className="btn-ghost" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn-gold" onClick={() => setAddOpen(false)}>Save Inquiry</button></>}
      >
        <div className="space-y-3">
          <div><label className="label mb-1.5 block">Name</label><input className="input" placeholder="Prospective student name" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label mb-1.5 block">Phone</label><input className="input" placeholder="+91" /></div>
            <div><label className="label mb-1.5 block">Source</label>
              <select className="input"><option>Website</option><option>Walk-in</option><option>Referral</option><option>Instagram</option></select>
            </div>
          </div>
          <div><label className="label mb-1.5 block">Interested Course</label><input className="input" placeholder="e.g. NEET Intensive" /></div>
          <div className="flex items-center gap-2">
            <UserCheck size={15} className="text-royal-500" />
            <p className="text-xs text-ink-400">Will be auto-assigned to the on-duty counselor.</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}
