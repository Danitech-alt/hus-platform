import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from './locales/fr'
import en from './locales/en'
import { ThemeProvider } from 'styled-components'
import { theme } from './styles/theme'
import App from './app/App'
import GlobalStyles from './styles/GlobalStyles'

i18n.on('languageChanged', (l) => { document.documentElement.lang = l; localStorage.setItem('lang', l) })
i18n.use(initReactI18next).init({ resources: { fr: { translation: fr }, en: { translation: en } }, lng: localStorage.getItem('lang') || 'fr', fallbackLng: 'fr', interpolation: { escapeValue: false } })
createRoot(document.getElementById('root')).render(<BrowserRouter><ThemeProvider theme={theme}><GlobalStyles /><App /></ThemeProvider></BrowserRouter>)
