import { useMemo, useState } from 'react'
import { Search, Plus, Filter, Download, Eye, QrCode, FileText } from 'lucide-react'
import { PageHeader, Badge, Avatar, Modal, EmptyState } from '../components/ui/Primitives.jsx'
import { students, batches, courses } from '../data/mockData.js'

export default function Students() {
  const [query, setQuery] = useState('')
  const [batchFilter, setBatchFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [addOpen, setAddOpen] = useState(false)

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchesQuery = `${s.name} ${s.id} ${s.phone}`.toLowerCase().includes(query.toLowerCase())
      const matchesBatch = batchFilter === 'All' || s.batch === batchFilter
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter
      return matchesQuery && matchesBatch && matchesStatus
    })
  }, [query, batchFilter, statusFilter])

  return (
    <div>
      <PageHeader
        eyebrow="Student Management"
        title="All Students"
        subtitle="Registration, batch allocation, documents and academic records — all in one place."
        action={
          <>
            <button className="btn-ghost"><Download size={16} /> Export</button>
            <button className="btn-gold" onClick={() => setAddOpen(true)}><Plus size={16} /> New Student</button>
          </>
        }
      />

      <div className="card p-4 mb-5 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, admission no. or phone" className="input pl-9" />
        </div>
        <select value={batchFilter} onChange={(e) => setBatchFilter(e.target.value)} className="input w-auto">
          <option>All</option>
          {batches.map((b) => <option key={b.id}>{b.name}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input w-auto">
          <option>All</option>
          <option>Active</option>
          <option>Alumni</option>
        </select>
        <button className="btn-ghost"><Filter size={16} /> More Filters</button>
      </div>

      <div className="card overflow-x-auto">
        {filtered.length === 0 ? (
          <EmptyState icon={Search} title="No students found" subtitle="Try adjusting your search or filters." />
        ) : (
          <table className="table-shell min-w-[880px]">
            <thead>
              <tr>
                <th>Student</th>
                <th>Admission No.</th>
                <th>Batch / Course</th>
                <th>Attendance</th>
                <th>Fee Status</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar name={s.name} size={34} />
                      <div>
                        <p className="font-semibold text-royal-900 dark:text-white">{s.name}</p>
                        <p className="text-xs text-ink-400">{s.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="font-mono text-xs">{s.id}</td>
                  <td>
                    <p className="font-medium">{s.batch}</p>
                    <p className="text-xs text-ink-400">{s.course}</p>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-ink-100 dark:bg-royal-800 overflow-hidden">
                        <div className="h-full bg-royal-600" style={{ width: `${s.attendance}%` }} />
                      </div>
                      <span className="text-xs font-semibold">{s.attendance}%</span>
                    </div>
                  </td>
                  <td><Badge>{s.feeStatus}</Badge></td>
                  <td><Badge>{s.status}</Badge></td>
                  <td>
                    <button onClick={() => setSelected(s)} className="text-royal-600 dark:text-gold-400 hover:underline text-xs font-semibold flex items-center gap-1">
                      <Eye size={14} /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Profile drawer-as-modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Student Profile">
        {selected && (
          <div>
            <div className="flex items-center gap-4 mb-5">
              <Avatar name={selected.name} size={56} />
              <div>
                <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">{selected.name}</p>
                <p className="text-xs text-ink-400 font-mono">{selected.id}</p>
                <div className="flex gap-1.5 mt-1">
                  <Badge>{selected.status}</Badge>
                  <Badge>{selected.feeStatus}</Badge>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm mb-5">
              <div><p className="label">Batch</p><p className="font-medium text-royal-900 dark:text-white">{selected.batch}</p></div>
              <div><p className="label">Course</p><p className="font-medium text-royal-900 dark:text-white">{selected.course}</p></div>
              <div><p className="label">Parent / Guardian</p><p className="font-medium text-royal-900 dark:text-white">{selected.parent}</p></div>
              <div><p className="label">Phone</p><p className="font-medium text-royal-900 dark:text-white">{selected.phone}</p></div>
              <div><p className="label">Attendance</p><p className="font-medium text-royal-900 dark:text-white">{selected.attendance}%</p></div>
              <div><p className="label">Outstanding Dues</p><p className="font-medium text-royal-900 dark:text-white">₹{selected.dues.toLocaleString('en-IN')}</p></div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn-ghost"><QrCode size={15} /> QR ID Card</button>
              <button className="btn-ghost"><FileText size={15} /> Documents</button>
              <button className="btn-primary">Transfer to Alumni</button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Register New Student"
        footer={<><button className="btn-ghost" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn-gold" onClick={() => setAddOpen(false)}>Save Student</button></>}
      >
        <div className="space-y-3">
          <div><label className="label mb-1.5 block">Full Name</label><input className="input" placeholder="Enter student name" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label mb-1.5 block">Course</label><select className="input">{courses.map((c) => <option key={c.id}>{c.name}</option>)}</select></div>
            <div><label className="label mb-1.5 block">Batch</label><select className="input">{batches.map((b) => <option key={b.id}>{b.name}</option>)}</select></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label mb-1.5 block">Parent Name</label><input className="input" placeholder="Guardian name" /></div>
            <div><label className="label mb-1.5 block">Phone</label><input className="input" placeholder="+91" /></div>
          </div>
          <p className="text-xs text-ink-400">Admission number and QR ID card will be generated automatically on save.</p>
        </div>
      </Modal>
    </div>
  )
}
