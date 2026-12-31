import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiMenu, FiX, FiHome, FiMonitor, FiSmartphone, FiHeadphones, FiTool, FiDownload, FiInfo, FiMail } from 'react-icons/fi'
import { FaFacebook } from 'react-icons/fa'
import site from '../../config/siteConfig'
import logo from '../../assets/logo-hus.png'
import * as S from './Header.styles'

const links = [
  ['home', '/', FiHome], ['computers', '/ordinateurs', FiMonitor], ['phones', '/telephones', FiSmartphone],
  ['accessories', '/accessoires', FiHeadphones], ['maintenance', '/maintenance', FiTool],
  ['downloads', '/telechargements', FiDownload], ['about', '/a-propos', FiInfo], ['contact', '/contact', FiMail],
]

export default function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const { pathname, state } = useLocation()
  const close = () => setOpen(false)

  useEffect(() => {
    setOpen(false)
    if (!state?.keep) window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const items = links.map(([key, path, Icon]) => (
    <S.Item key={key} to={path} end onClick={close}>
      <Icon aria-hidden="true" /> {t(key)}
    </S.Item>
  ))

  const actions = (
    <>
      <S.Languages>
        {['fr', 'en'].map((lang) => (
          <button key={lang} aria-pressed={i18n.language === lang} onClick={() => i18n.changeLanguage(lang)}>
            {lang.toUpperCase()}
          </button>
        ))}
      </S.Languages>
      <S.Login to="/connexion" onClick={close}>{t('login')}</S.Login>
    </>
  )

  return (
    <>
      <S.Bar>
        <Link to="/"><S.Logo src={logo} alt="HUS" /></Link>
        <S.DesktopNav>{items}</S.DesktopNav>
        <S.Actions>{actions}</S.Actions>
        <S.Toggle onClick={() => setOpen(true)} aria-label={t('open')} aria-expanded={open}><FiMenu /></S.Toggle>
      </S.Bar>
      <S.Overlay $open={open} onClick={close} />
      <S.Drawer $open={open}>
        <S.DrawerTop>
          <S.Logo src={logo} alt="HUS" />
          <S.Close onClick={close} aria-label={t('close')}><FiX /></S.Close>
        </S.DrawerTop>
        {items}
        <S.DrawerActions>{actions}</S.DrawerActions>
        <S.Social>
          <p>{t('social')}</p>
          <a href={site.facebook} aria-label="Facebook"><FaFacebook /></a>
          <small>© {new Date().getFullYear()} HUS. {t('rights')}</small>
        </S.Social>
      </S.Drawer>
    </>
  )
}