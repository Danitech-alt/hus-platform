import { useTranslation } from 'react-i18next'
import site from '../config/siteConfig'
import { Img } from '../components'
import { wa } from '../services'

const apps = [['VLC', 'Multimédia / Media'], ['7-Zip', 'Archives'], ['LibreOffice', 'Bureautique / Office']]

export default function Page({ id }) {
  const { t } = useTranslation()
  const text = { maintenance: 'repair', about: 'intro', contact: 'hello', login: 'soon' }[id]
  return <section className="wrap"><h2>{t(id)}</h2>
    <p>{t(text ?? (id === 'downloads' ? 'soon' : 'legal'))}</p>
    {id === 'downloads' && <div className="grid">{apps.map(([n, c]) => <div className="card" key={n}><h3>{n}</h3><p>{c}</p><p>Windows</p><button className="btn alt" disabled>{t('soon')}</button></div>)}</div>}
    {id === 'contact' && <><p>{t('phone')} : {site.phone || t('ask')}</p><p>Email : {site.email}</p><p>{site.address}<br />{site.addressNote}</p><div style={{ maxWidth: 560 }}><Img src="/images/location.jpg" alt={t('contact')} /></div></>}
    {['maintenance', 'contact', 'about'].includes(id) && <div className="row"><a className="btn" href={wa(t('hello'))}>WhatsApp</a></div>}
  </section>
}
