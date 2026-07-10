import { createContext, useContext, useState } from 'react'

const dict = {
  en: {
    welcome: 'Welcome back',
    search: 'Search students, staff, receipts...',
    dashboard: 'Dashboard',
    logout: 'Log out'
  },
  te: {
    welcome: 'తిరిగి స్వాగతం',
    search: 'విద్యార్థులు, సిబ్బంది, రసీదులు వెతకండి...',
    dashboard: 'డాష్‌బోర్డ్',
    logout: 'లాగ్ అవుట్'
  }
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = (key) => dict[lang]?.[key] ?? dict.en[key] ?? key
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
