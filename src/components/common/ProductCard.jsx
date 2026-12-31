
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Share2, Copy } from 'lucide-react'
import { Img } from '../index'
import { wa, productUrl } from '../../services'
import * as S from './ProductCard.styles'

export default function ProductCard({ p, onOpen }) {
  const { t, i18n } = useTranslation()
  const [copied, setCopied] = useState(false)

  const lang = i18n.language.startsWith('en') ? 'en' : 'fr'
  const money = (n) => `${n.toLocaleString(lang)} FCFA`
  const url = productUrl(p)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt(t('copy'), url)
    }
  }

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: p.name,
          url,
        })
      } catch (error) {
        if (error.name !== 'AbortError') {
          await copy()
        }
      }
    } else {
      await copy()
    }
  }

  return (
    <S.Card>
      <Img src={p.image} alt={p.name} />

      <h3>{p.name}</h3>

      <p className="product-meta">
        {t(p.condition)}
        {p.usage && ` · ${t(p.usage)}`}
      </p>

      {p.price != null && (
        <p className="price">
          {money(p.promo ?? p.price)}
          {p.promo != null && <s>{money(p.price)}</s>}
        </p>
      )}

      {p.stock != null && (
        <p className="availability">
          {t(p.stock > 0 ? 'available' : 'out')}
        </p>
      )}

      {!onOpen && (
        <div className="product-details">
          <p>{p.description?.[lang]}</p>

          <ul>
            {p.specs?.[lang]?.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <p>Réf. {p.ref}</p>

          <p>
            {t('warranty')} : {p.warranty?.[lang] ?? t('ask')}
          </p>
        </div>
      )}

      <S.Actions>
        {onOpen && (
          <S.Details type="button" onClick={onOpen}>
            {t('details')}
          </S.Details>
        )}

        <S.Order
          className="btn"
          href={wa(t('msg', { name: p.name }))}
          target="_blank"
          rel="noreferrer"
        >
          {t('order')}
        </S.Order>

        <S.ActionButton
          type="button"
          aria-label={t('share')}
          title={t('share')}
          onClick={share}
        >
          <Share2 size={17} />
        </S.ActionButton>

        <S.ActionButton
          type="button"
          aria-label={t('copy')}
          title={t('copy')}
          onClick={copy}
        >
          <Copy size={17} />
        </S.ActionButton>
      </S.Actions>

      {copied && (
        <S.Status role="status" aria-live="polite">
          {t('copied')}
        </S.Status>
      )}
    </S.Card>
  )
}
