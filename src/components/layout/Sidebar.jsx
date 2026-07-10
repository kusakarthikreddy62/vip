import { NavLink } from 'react-router-dom'
import { X, GraduationCap } from 'lucide-react'
import { navItems } from '../../data/navConfig.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const items = navItems.filter((i) => i.roles.includes(user?.role))

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed lg:sticky top-0 z-40 h-screen w-72 bg-royal-gradient text-white flex flex-col shrink-0
        transition-transform duration-300 ease-out ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="seal h-10 w-10 font-display font-bold text-lg">V</div>
            <div>
              <p className="font-display font-semibold leading-tight text-white">VIP eTechno</p>
              <p className="text-[11px] tracking-wide text-gold-300 uppercase">Academy CRM</p>
            </div>
          </div>
          <button className="lg:hidden text-white/70" onClick={onClose}><X size={20} /></button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <item.icon size={18} strokeWidth={2} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-white/10">
          <div className="rounded-xl bg-white/5 p-3 flex items-center gap-2 text-xs text-royal-100/80">
            <GraduationCap size={16} className="text-gold-300 shrink-0" />
            <span>Excellence in Coaching, Since 2010</span>
          </div>
        </div>
      </aside>
    </>
  )
}
