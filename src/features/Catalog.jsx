
import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import products from '../data/Products.js'
import { Modal } from '../components'
import Card from '../components/common/ProductCard'

const filterOptions = {
  computers: [
    { value: '', label: 'all' },
    { value: 'civil', label: 'civil' },
    { value: 'accounting', label: 'accounting' },
    { value: 'design', label: 'design' },
    { value: 'software', label: 'software' },
    { value: 'gaming', label: 'gaming' },
    { value: 'office', label: 'office' },
  ],

  phones: [
    { value: '', label: 'allPhones' },
    { value: 'apple', label: 'iphone' },
    { value: 'samsung', label: 'samsung' },
    { value: 'google', label: 'googlePixel' },
    { value: 'tecno', label: 'tecno' },
    { value: 'infinix', label: 'infinix' },
    { value: 'xiaomi', label: 'xiaomi' },
  ],

  accessories: [
    { value: '', label: 'all' },
    { value: 'earphones', label: 'earphones' },
    { value: 'keyboard', label: 'keyboards' },
    { value: 'mouse', label: 'mice' },
    { value: 'powerbank', label: 'powerBanks' },
    { value: 'charger', label: 'chargers' },
    { value: 'smartwatch', label: 'smartwatches' },
  ],
}

const routes = {
  computers: '/ordinateurs',
  phones: '/telephones',
  accessories: '/accessoires',
}

export default function Catalog({ category }) {
  const { t } = useTranslation()
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const go = useNavigate()

  const selected = products.find((p) => p.slug === slug)
  const cat = category ?? selected?.category

  const filterKey =
    cat === 'computers' ? 'usage'
      : cat === 'phones' ? 'brand'
        : cat === 'accessories' ? 'type'
          : null

  const selectedFilter = filterKey ? params.get(filterKey) ?? '' : ''

  const options = filterOptions[cat] ?? []

  const move = (pathname) =>
    go(
      { pathname, search: params.toString() },
      { state: { keep: true } }
    )

  const list = products.filter((p) =>
    (!cat || p.category === cat) &&
    (!selectedFilter || p[filterKey] === selectedFilter) &&
    p.name.toLowerCase().includes(q.toLowerCase())
  )

  const changeFilter = (value) => {
    setParams(value ? { [filterKey]: value } : {})
  }

  return (
    <section className="wrap">
      <h2>{t(cat ?? 'catalog')}</h2>

      <input
        className="field"
        type="search"
        placeholder={t('search')}
        aria-label={t('search')}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {options.length > 0 && (
        <div className="tabs">
          {options.map((option) => (
            <button
              key={option.value || 'all'}
              type="button"
              className={
                selectedFilter === option.value
                  ? 'btn'
                  : 'btn alt'
              }
              onClick={() => changeFilter(option.value)}
            >
              {t(option.label)}
            </button>
          ))}
        </div>
      )}

      <div className="grid">
        {list.map((p) => (
          <Card
            key={p.slug}
            p={p}
            onOpen={() => move(`/produit/${p.slug}`)}
          />
        ))}
      </div>

      {!list.length && <p>{t('empty')}</p>}

      {selected && (
        <Modal
          key={slug}
          onClose={() => move(routes[selected.category])}
        >
          <Card p={selected} />
        </Modal>
      )}
    </section>
  )
}
