import { useState } from 'react'
import { Plus, Briefcase, CalendarOff, Wallet, TrendingUp } from 'lucide-react'
import { PageHeader, StatCard, Avatar, Badge, Modal } from '../components/ui/Primitives.jsx'
import { staff } from '../data/mockData.js'

const teamRoles = ['Admin', 'Teacher', 'Counselor', 'Accountant', 'Super Admin']

export default function Staff() {
  const [addOpen, setAddOpen] = useState(false)
  const team = staff.filter((s) => teamRoles.includes(s.role))

  return (
    <div>
      <PageHeader
        eyebrow="Staff Management"
        title="Team Directory"
        subtitle="Profiles, salary records, leave management and performance tracking."
        action={<button className="btn-gold" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Staff</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Briefcase} label="Total Staff" value={team.length + 20} accent="royal" />
        <StatCard icon={CalendarOff} label="On Leave Today" value="3" accent="white" />
        <StatCard icon={Wallet} label="Monthly Payroll" value="₹18.4L" accent="gold" />
        <StatCard icon={TrendingUp} label="Avg. Performance" value="4.6 / 5" accent="white" />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {team.map((member) => (
          <div key={member.id} className="card p-5 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={member.name} color={member.avatarColor} size={44} />
              <div>
                <p className="font-semibold text-royal-900 dark:text-white">{member.name}</p>
                <p className="text-xs text-ink-400">{member.dept}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Badge>{member.role}</Badge>
              <Badge>{member.status}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-ink-400 border-t border-ink-100 dark:border-royal-800 pt-3">
              <div><p className="label">Salary</p><p className="text-royal-900 dark:text-white font-semibold">₹{member.salary.toLocaleString('en-IN')}</p></div>
              <div><p className="label">Leaves Taken</p><p className="text-royal-900 dark:text-white font-semibold">{member.leaves}</p></div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Staff Member"
        footer={<><button className="btn-ghost" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn-gold" onClick={() => setAddOpen(false)}>Save</button></>}
      >
        <div className="space-y-3">
          <div><label className="label mb-1.5 block">Full Name</label><input className="input" placeholder="Staff name" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label mb-1.5 block">Role</label><select className="input">{teamRoles.map((r) => <option key={r}>{r}</option>)}</select></div>
            <div><label className="label mb-1.5 block">Department</label><input className="input" placeholder="e.g. Physics" /></div>
          </div>
          <div><label className="label mb-1.5 block">Monthly Salary</label><input type="number" className="input" placeholder="₹" /></div>
        </div>
      </Modal>
    </div>
  )
}
