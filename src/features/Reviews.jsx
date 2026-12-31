import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { ArrowRight, ChevronLeft, ChevronRight, Star, ThumbsUp } from 'lucide-react'
import { Img } from '../components'
import { wa } from '../services'

// Modifiez les avis ici (photos dans public/images/)
const reviews = [
  { name: 'Hus Simo', photo: '/images/avis-1.jpg', stars: 5, likes: 8,
    fr: 'Livraison rapide et produits fiables.', en: 'Fast delivery and reliable products.' },
  { name: 'Danielle Mabouanda', photo: '/images/avis-2.jpg', stars: 5, likes: 10,
    fr: 'Votre service maintenance est excellent monsieur, franchement c’est le top.', en: 'Your maintenance service is excellent, sir, honestly it is the best.' },
  { name: 'Lyne Kaptchuang', photo: '/images/avis-3.jpg', stars: 4, likes: 15,
    fr: 'Bonne expérience globale mais surtout sur le choix de mon ordinateur.', en: 'A good experience overall, especially choosing my computer.' },
]

const texts = {
  fr: { title: 'Avis des utilisateurs', prev: 'Avis précédent', next: 'Avis suivant', kicker: 'Besoin d’un service ?', heading: 'Choisir le PC qui te convient', sub: 'Faites votre choix ou discutez avec HUS', contact: 'Prendre contact' },
  en: { title: 'Customer reviews', prev: 'Previous review', next: 'Next review', kicker: 'Need a service?', heading: 'Choose the PC that suits you', sub: 'Make your choice or chat with HUS', contact: 'Get in touch' },
}

const Section = styled.section`
  h2 { text-align: center; }
  .carousel { display: flex; align-items: center; gap: 8px; }
  .arrow { flex: none; width: 44px; border: 1px solid var(--green); border-radius: 50%; background: #fff; color: var(--green); cursor: pointer; display: grid; place-items: center; }
  .arrow:hover { background: var(--green); color: #fff; }
  .list { flex: 1; display: grid; gap: 16px; }
  article { display: flex; flex-direction: column; text-align: center; padding: 18px; border-radius: 14px; box-shadow: 0 6px 24px #14492d1a; }
  article:nth-child(n + 2) { display: none; }
  article img { width: 56px; height: 56px; aspect-ratio: 1; border-radius: 50%; border: 2px solid var(--yellow); }
  .stars { display: flex; gap: 2px; margin: 10px 0 4px; color: var(--yellow); }
  .likes { display: flex; justify-content: flex-end; align-items: center; gap: 4px; margin-top: auto; padding-top: 10px; color: #667; font-size: .85rem; }
  @media (min-width: 650px) { .list { grid-template-columns: 1fr 1fr; } article:nth-child(2) { display: flex; } }
  @media (min-width: 950px) { .list { grid-template-columns: repeat(3, 1fr); } article:nth-child(3) { display: flex; } }
`

const Cta = styled.section`
  background: var(--soft);
  .inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px; }
  .kicker { display: flex; align-items: center; gap: 14px; color: var(--green); font-weight: 600; text-transform: uppercase; font-size: .85rem; }
  .kicker::before { content: ''; width: 32px; height: 2px; background: var(--yellow); }
  h2 { color: var(--ink); font-size: clamp(2rem, 4vw, 2.8rem); margin: 8px 0; }
`

export default function Reviews() {
  const { i18n } = useTranslation()
  const lang = i18n.language === 'en' ? 'en' : 'fr'
  const t = texts[lang]
  const [start, setStart] = useState(0)
  const ordered = reviews.map((_, n) => reviews[(start + n) % reviews.length])
  const move = (step) => setStart((start + step + reviews.length) % reviews.length)

  return <>
    <Section className="wrap">
      <h2>{t.title}</h2>
      <div className="carousel">
        <button className="arrow" aria-label={t.prev} onClick={() => move(-1)}><ChevronLeft /></button>
        <div className="list" aria-live="polite">
          {ordered.map((r) => <article key={r.name}>
            <Img src={r.photo} alt={r.name} />
            <div className="stars" role="img" aria-label={`${r.stars}/5`}>{Array.from({ length: r.stars }, (_, n) => <Star key={n} size={16} fill="currentColor" />)}</div>
            <h3 style={{ textAlign: 'center' }}>{r.name}</h3>
            <p>{r[lang]}</p>
            <span className="likes"><ThumbsUp size={14} />{r.likes}</span>
          </article>)}
        </div>
        <button className="arrow" aria-label={t.next} onClick={() => move(1)}><ChevronRight /></button>
      </div>
    </Section>
    <Cta>
      <div className="wrap inner">
        <div><p className="kicker">{t.kicker}</p><h2>{t.heading}</h2><p>{t.sub}</p></div>
        <a className="btn" href={wa(t.heading)} target="_blank" rel="noreferrer">{t.contact}<ArrowRight size={18} /></a>
      </div>
    </Cta>
  </>
}
