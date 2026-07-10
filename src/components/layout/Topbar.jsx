import { useState } from 'react'
import { Menu, Search, Bell, Moon, Sun, Languages, LogOut, ChevronDown } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { Avatar } from '../ui/Primitives.jsx'
import { announcements } from '../../data/mockData.js'

export default function Topbar({ onMenu }) {
  const { dark, toggle } = useTheme()
  const { lang, setLang, t } = useLanguage()
  const { user, logout } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-royal-900/80 backdrop-blur-md border-b border-ink-100 dark:border-royal-800">
      <div className="flex items-center gap-3 px-4 md:px-6 py-3.5">
        <button className="lg:hidden text-royal-700 dark:text-white" onClick={onMenu}>
          <Menu size={22} />
        </button>

        <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input className="input pl-9" placeholder={t('search')} />
          </div>
        </div>

        <div className="flex-1 md:hidden" />

        <div className="flex items-center gap-1.5 md:gap-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
            className="h-9 px-2.5 rounded-lg text-xs font-bold text-royal-600 dark:text-gold-400 hover:bg-royal-50 dark:hover:bg-royal-800 flex items-center gap-1"
            title="Toggle language"
          >
            <Languages size={16} /> {lang === 'en' ? 'EN' : 'తె'}
          </button>

          <button onClick={toggle} className="h-9 w-9 rounded-lg grid place-items-center text-royal-600 dark:text-gold-400 hover:bg-royal-50 dark:hover:bg-royal-800">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="relative">
            <button onClick={() => setNotifOpen((v) => !v)} className="h-9 w-9 rounded-lg grid place-items-center relative text-royal-600 dark:text-gold-400 hover:bg-royal-50 dark:hover:bg-royal-800">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gold-500 ring-2 ring-white dark:ring-royal-900" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 card p-3 animate-fadeUp">
                <p className="label px-2 pb-2">Notifications</p>
                {announcements.map((a) => (
                  <div key={a.id} className="px-2 py-2 rounded-lg hover:bg-royal-50 dark:hover:bg-royal-800/50">
                    <p className="text-sm font-semibold text-royal-900 dark:text-white">{a.title}</p>
                    <p className="text-xs text-ink-400 mt-0.5 line-clamp-2">{a.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative pl-1">
            <button onClick={() => setMenuOpen((v) => !v)} className="flex items-center gap-2 pl-1 pr-2 h-9 rounded-lg hover:bg-royal-50 dark:hover:bg-royal-800">
              <Avatar name={user?.name || 'User'} color={user?.avatarColor} size={30} />
              <span className="hidden sm:block text-sm font-semibold text-royal-900 dark:text-white">{user?.name}</span>
              <ChevronDown size={14} className="text-ink-400 hidden sm:block" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-56 card p-2 animate-fadeUp">
                <div className="px-3 py-2 border-b border-ink-100 dark:border-royal-800 mb-1">
                  <p className="text-sm font-semibold text-royal-900 dark:text-white">{user?.name}</p>
                  <p className="text-xs text-ink-400">{user?.role}</p>
                </div>
                <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                  <LogOut size={15} /> {t('logout')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
