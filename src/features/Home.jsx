import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import products from '../data/Products.js'
import { Card, Img, paths } from '../components'
import { wa } from '../services'
import Hero from './Hero'
import Reviews from './Reviews'

export default function Home() {
  const { t } = useTranslation()
  const go = useNavigate()
  return <>
    <Hero />

    <section className="wrap categories-section">
      <h2>{t('categories')}</h2>

      <div className="grid">
        {['computers', 'phones', 'accessories', 'maintenance'].map((k, index) => (
          <Link to={paths[k]} className="category-card" key={k}>
            <div className="category-heading">
              <span className="category-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{t(k)}</h3>
            </div>

            <Img src={`/images/${k}.jpg`} alt={t(k)} />

            <div className="category-content">
              <p>{t(`${k}Description`)}</p>
              <span className="category-link">{t('exploreCategory')} <span>→</span></span>
            </div>
          </Link>
        ))}
      </div>

      <div className="tabs">
        {['civil', 'accounting', 'design', 'software', 'gaming', 'office'].map((u) => (
          <Link className="btn alt" key={u} to={`/ordinateurs?usage=${u}`}>{t(u)}</Link>
        ))}
      </div>
    </section>

    <section className="soft"><div className="wrap"><h2>{t('featured')}</h2><div className="grid">{products.slice(0, 4).map((p) => <Card key={p.slug} p={p} onOpen={() => go(`/produit/${p.slug}`)} />)}</div></div></section>
    <Reviews />
    <section style={{ background: 'var(--yellow)' }}><div className="wrap"><h2>{t('biz')}</h2><p>{t('bizText')}</p><div className="row"><a className="btn" href={wa(`${t('quote')} : ${t('biz')}`)}>{t('quote')}</a></div></div></section>
  </>
}
