import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Share2, Copy, X, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { FaFacebook, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import site from '../config/siteConfig'
import { wa, productUrl } from '../services'

export const paths = { home: '/', computers: '/ordinateurs', phones: '/telephones', accessories: '/accessoires', maintenance: '/maintenance', downloads: '/telechargements', about: '/a-propos', contact: '/contact' }
export const Img = ({ src, alt }) => <img data-zoom src={src} alt={alt} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/placeholder.svg' }} />

export function Modal({ children, onClose, className }) {
  const ref = useRef()
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])
  return <dialog ref={ref} className={className} onClose={onClose}>
    <button className="btn alt" aria-label="Fermer / Close" onClick={() => ref.current.close()}><X /></button>{children}</dialog>
}

export function Lightbox() {
  const [img, setImg] = useState(null)
  useEffect(() => {
    const open = (e) => e.target.matches('img[data-zoom]') && setImg(e.target.src)
    document.addEventListener('click', open)
    return () => document.removeEventListener('click', open)
  }, [])
  return img && <Modal className="zoom" onClose={() => setImg(null)}><img src={img} alt="" /></Modal>
}

export { default as Card } from './common/ProductCard'

export function Footer() {
  const { t } = useTranslation()
  return <footer><div className="wrap grid">
    <div><h3>HUS</h3><p>{t('intro')}</p></div>
    <div>{['home', 'about', 'contact'].map((k) => <Link key={k} to={paths[k]}>{t(k)}</Link>)}
      <Link to="/aide">{t('help')}</Link><Link to="/confidentialite">{t('privacy')}</Link><Link to="/conditions">{t('terms')}</Link></div>
    <div><h3>{t('categories')}</h3>{['computers', 'phones', 'accessories', 'maintenance', 'downloads'].map((k) => <Link key={k} to={paths[k]}>{t(k)}</Link>)}</div>
    <div><h3>{t('contact')}</h3>{site.phone && <p><Phone size={18} />{site.phone}</p>}<p><Mail size={18} />{site.email}</p><p><MapPin size={18} /><span>{site.address}<br /><small>{site.addressNote}</small></span></p>{site.hours && <p><Clock size={18} />{site.hours}</p>}
      <p>{t('follow')}</p><div className="row"><a href={site.facebook} aria-label="Facebook"><FaFacebook size={26} /></a><a href={site.tiktok} aria-label="TikTok"><FaTiktok size={26} /></a><a href={wa(t('hello'))} aria-label="WhatsApp"><FaWhatsapp size={26} /></a></div>
      <a href={site.whatsappGroup}>{t('group')}</a></div>
  </div></footer>
}
