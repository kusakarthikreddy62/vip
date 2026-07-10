import { FileBarChart, Download, FileSpreadsheet, FileText } from 'lucide-react'
import { PageHeader } from '../components/ui/Primitives.jsx'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { revenueByMonth } from '../data/mockData.js'

const reportTypes = [
  { title: 'Admission Reports', desc: 'Inquiries, conversions and admission trends by course.' },
  { title: 'Attendance Reports', desc: 'Daily, weekly and monthly attendance across batches.' },
  { title: 'Fee Reports', desc: 'Collections, dues, installments and scholarship summaries.' },
  { title: 'Student Performance Reports', desc: 'Exam-wise marks, rank trends and subject analysis.' },
  { title: 'Staff Reports', desc: 'Attendance, leave balances and performance ratings.' },
  { title: 'Revenue Reports', desc: 'Monthly revenue, expenses and net income by branch.' }
]

export default function Reports() {
  return (
    <div>
      <PageHeader
        eyebrow="Reports"
        title="Reports Centre"
        subtitle="Generate and export detailed reports across every module."
      />

      <div className="card p-5 mb-6">
        <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-1">Revenue Overview</p>
        <p className="text-xs text-ink-400 mb-4">Monthly revenue vs. expenses</p>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={revenueByMonth}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9ebf0" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ borderRadius: 12, border: '1px solid #e9ebf0' }} />
            <Bar dataKey="revenue" fill="#1e3a8a" radius={[6, 6, 0, 0]} name="Revenue" />
            <Bar dataKey="expenses" fill="#d4af37" radius={[6, 6, 0, 0]} name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reportTypes.map((r) => (
          <div key={r.title} className="card p-5">
            <div className="h-10 w-10 rounded-xl bg-royal-50 dark:bg-royal-800 grid place-items-center text-royal-600 dark:text-gold-400 mb-3">
              <FileBarChart size={18} />
            </div>
            <p className="font-semibold text-royal-900 dark:text-white">{r.title}</p>
            <p className="text-xs text-ink-400 mt-1 mb-4">{r.desc}</p>
            <div className="flex gap-2">
              <button className="btn-ghost flex-1 justify-center text-xs"><FileText size={14} /> PDF</button>
              <button className="btn-ghost flex-1 justify-center text-xs"><FileSpreadsheet size={14} /> Excel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
