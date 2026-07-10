import { useState } from 'react'
import { MessageSquare, Send, Users, Smartphone, Mail, Bell as BellIcon } from 'lucide-react'
import { PageHeader, StatCard, Badge } from '../components/ui/Primitives.jsx'
import { messagesLog } from '../data/mockData.js'

const channels = [
  { key: 'SMS', icon: Smartphone },
  { key: 'WhatsApp', icon: MessageSquare },
  { key: 'Email', icon: Mail },
  { key: 'Push', icon: BellIcon }
]

export default function Communication() {
  const [activeChannels, setActiveChannels] = useState(['SMS', 'WhatsApp'])
  const [audience, setAudience] = useState('All Students')
  const [message, setMessage] = useState('')

  const toggleChannel = (key) =>
    setActiveChannels((prev) => (prev.includes(key) ? prev.filter((c) => c !== key) : [...prev, key]))

  return (
    <div>
      <PageHeader
        eyebrow="Communication"
        title="Bulk Messaging"
        subtitle="Reach students, parents and staff instantly across SMS, WhatsApp, Email and Push."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Send} label="Messages Sent (MTD)" value="4,812" accent="royal" />
        <StatCard icon={MessageSquare} label="WhatsApp Delivered" value="98.2%" accent="gold" />
        <StatCard icon={Smartphone} label="SMS Delivered" value="99.1%" accent="white" />
        <StatCard icon={Users} label="Active Recipients" value="1,230" accent="white" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-5">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Compose Message</p>

          <label className="label mb-1.5 block">Channels</label>
          <div className="flex flex-wrap gap-2 mb-4">
            {channels.map((c) => (
              <button
                key={c.key}
                onClick={() => toggleChannel(c.key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold border transition-all ${activeChannels.includes(c.key) ? 'bg-royal-600 border-royal-600 text-white' : 'border-ink-100 dark:border-royal-800 text-ink-600 dark:text-ink-100'}`}
              >
                <c.icon size={15} /> {c.key}
              </button>
            ))}
          </div>

          <label className="label mb-1.5 block">Audience</label>
          <select value={audience} onChange={(e) => setAudience(e.target.value)} className="input mb-4">
            <option>All Students</option>
            <option>All Parents</option>
            <option>All Staff</option>
            <option>Batch JEE-A Morning</option>
            <option>Fee Overdue Students</option>
          </select>

          <label className="label mb-1.5 block">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="input resize-none"
            placeholder="Type your announcement here..."
          />
          <div className="flex items-center justify-between mt-4">
            <p className="text-xs text-ink-400">{message.length}/300 characters</p>
            <button className="btn-gold"><Send size={15} /> Send Now</button>
          </div>
        </div>

        <div className="card p-5">
          <p className="font-display text-lg font-semibold text-royal-900 dark:text-white mb-4">Recent Messages</p>
          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {messagesLog.map((m) => (
              <div key={m.id} className="border-b border-ink-100 dark:border-royal-800 pb-3 last:border-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge>{m.channel}</Badge>
                  <Badge>{m.status}</Badge>
                </div>
                <p className="text-sm text-royal-900 dark:text-white">{m.content}</p>
                <p className="text-xs text-ink-400 mt-1">{m.audience} · {m.sentAt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
