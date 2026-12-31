import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { Menu, X, Search } from 'lucide-react'
import { FaFacebook, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import site from '../config/siteConfig'
import { wa } from '../services'
import { paths } from './index'

const Wrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: #fff;
  border-bottom: 1px solid #e3e8e4;

  .bar { display: flex; align-items: center; gap: 8px; max-width: 1240px; margin: auto; padding: 10px 14px; }
  .logo { margin-right: auto; display: flex; font: italic 700 2rem 'Barlow Semi Condensed', sans-serif; color: var(--green); }
  .logo img { height: 40px; width: auto; }
  .icon { width: 44px; height: 44px; display: grid; place-items: center; flex: none; border: 1px solid #dfe6e1; border-radius: 8px; background: #fff; color: var(--green); cursor: pointer; font-weight: 600; }
  nav { display: none; }
  nav a { padding: 11px 8px; }
  nav a.active { color: var(--green); font-weight: 600; box-shadow: inset 0 -3px var(--yellow); }
  .login-desktop { display: none; }

  .panel { display: flex; flex-direction: column; padding: 8px 20px 24px; max-height: calc(100dvh - 65px); overflow-y: auto; border-top: 1px solid #e3e8e4; }
  .panel > a { padding: 11px 4px; border-bottom: 1px solid var(--soft); }
  .panel > a.active { color: var(--green); font-weight: 600; }
  .panel .login { align-self: center; min-width: 200px; min-height: 44px; margin-top: 18px; }
  .social { display: flex; justify-content: center; gap: 14px; margin-top: 18px; }
  .social a { width: 46px; height: 46px; display: grid; place-items: center; border-radius: 50%; background: var(--green); color: #fff; }

  @media (min-width: 1150px) {
    nav { display: flex; gap: 6px; margin-right: auto; font-size: .9rem; }
    .login-desktop { display: inline-flex; }
    .burger, .panel { display: none; }
  }
`

export default function Header() {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [soon, setSoon] = useState(false)

  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [])

  const links = Object.entries(paths).map(([key, to]) => <NavLink key={key} to={to} onClick={() => setOpen(false)}>{t(key)}</NavLink>)
  const login = (className) => <button className={`btn ${className}`} onClick={() => setSoon(!soon)}>{soon ? t('soon') : t('login')}</button>

  return <Wrapper>
    <div className="bar">
      {/* Logo : public/images/logo.png */}
      <Link to="/" className="logo">
        <img src="/images/logo.png" alt="HUS" onError={(e) => e.currentTarget.replaceWith('HUS')} />
      </Link>
      <nav>{links}</nav>
      <Link className="icon" to="/catalogue" aria-label={t('search')}><Search size={20} /></Link>
      <button className="icon" aria-label={i18n.language === 'fr' ? 'Switch to English' : 'Passer en français'} onClick={() => i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr')}>{i18n.language === 'fr' ? 'EN' : 'FR'}</button>
      {login('login-desktop')}
      <button className="icon burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div className="panel">
      {links}
      {login('login')}
      <div className="social">
        <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook size={22} /></a>
        <a href={wa(t('hello'))} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp size={24} /></a>
        <a href={site.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><FaTiktok size={21} /></a>
      </div>
    </div>}
  </Wrapper>
}
