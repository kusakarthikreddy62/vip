import { useState } from 'react'
import { Wallet, Receipt, AlertTriangle, PiggyBank, Plus, Download } from 'lucide-react'
import { PageHeader, StatCard, Badge, Modal } from '../components/ui/Primitives.jsx'
import { feeRecords, courses } from '../data/mockData.js'

export default function Fees() {
  const [payOpen, setPayOpen] = useState(false)
  const collected = feeRecords.filter((f) => f.status === 'Paid').reduce((s, f) => s + f.amount, 0)
  const pending = feeRecords.filter((f) => f.status !== 'Paid').reduce((s, f) => s + f.amount, 0)

  return (
    <div>
      <PageHeader
        eyebrow="Fee Management"
        title="Fees &amp; Payments"
        subtitle="Structures, installments, receipts, scholarships and Razorpay-powered online payments."
        action={<><button className="btn-ghost"><Download size={16} /> Financial Report</button><button className="btn-gold" onClick={() => setPayOpen(true)}><Plus size={16} /> Collect Fee</button></>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Wallet} label="Collected (MTD)" value={`₹${collected.toLocaleString('en-IN')}`} delta="+8.6%" deltaLabel="vs last month" accent="royal" />
        <StatCard icon={AlertTriangle} label="Pending / Overdue" value={`₹${pending.toLocaleString('en-IN')}`} positive={false} delta="-2.1%" deltaLabel="vs last month" accent="white" />
        <StatCard icon={Receipt} label="Receipts Generated" value="1,284" accent="gold" />
        <StatCard icon={PiggyBank} label="Scholarships Active" value="36" accent="white" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <div className="card p-5 lg:col-span-2">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Fee Structure by Course</p>
          <table className="table-shell">
            <thead><tr><th>Course</th><th>Total Fee</th><th>Installments</th><th>Duration</th></tr></thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td className="font-medium text-royal-900 dark:text-white">{c.name}</td>
                  <td>₹{c.fee.toLocaleString('en-IN')}</td>
                  <td>3 installments</td>
                  <td>{c.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card p-5">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Due Date Reminders</p>
          <div className="space-y-3">
            {feeRecords.filter(f => f.status !== 'Paid').map((f) => (
              <div key={f.id} className="flex items-center justify-between text-sm border-b border-ink-100 dark:border-royal-800 pb-2.5 last:border-0">
                <div>
                  <p className="font-medium text-royal-900 dark:text-white">{f.student}</p>
                  <p className="text-xs text-ink-400 font-mono">{f.admissionNo}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-rose-600">₹{f.amount.toLocaleString('en-IN')}</p>
                  <button className="text-[11px] text-royal-600 dark:text-gold-400 font-semibold hover:underline">Send Reminder</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <div className="flex items-center justify-between p-5 pb-0">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white">Recent Transactions</p>
        </div>
        <table className="table-shell min-w-[760px] mt-3">
          <thead>
            <tr><th>Receipt No.</th><th>Student</th><th>Amount</th><th>Mode</th><th>Date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {feeRecords.map((f) => (
              <tr key={f.id}>
                <td className="font-mono text-xs">{f.id}</td>
                <td className="font-medium text-royal-900 dark:text-white">{f.student}</td>
                <td>₹{f.amount.toLocaleString('en-IN')}</td>
                <td>{f.mode}</td>
                <td>{f.date}</td>
                <td><Badge>{f.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={payOpen}
        onClose={() => setPayOpen(false)}
        title="Collect Fee Payment"
        footer={<><button className="btn-ghost" onClick={() => setPayOpen(false)}>Cancel</button><button className="btn-gold" onClick={() => setPayOpen(false)}>Generate Receipt</button></>}
      >
        <div className="space-y-3">
          <div><label className="label mb-1.5 block">Student / Admission No.</label><input className="input" placeholder="Search student..." /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label mb-1.5 block">Amount</label><input type="number" className="input" placeholder="₹" /></div>
            <div><label className="label mb-1.5 block">Payment Mode</label>
              <select className="input"><option>Razorpay (UPI)</option><option>Razorpay (Card)</option><option>Cash</option><option>Bank Transfer</option></select>
            </div>
          </div>
          <div><label className="label mb-1.5 block">Discount / Scholarship (%)</label><input type="number" className="input" placeholder="0" /></div>
          <p className="text-xs text-ink-400">Online modes redirect to Razorpay checkout; a PDF receipt is auto-emailed &amp; WhatsApped to the parent.</p>
        </div>
      </Modal>
    </div>
  )
}
