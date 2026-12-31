import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Img } from '../components'

// Modifiez ici les textes et les images du carrousel
const slides = [
  { image: '/images/hero-1.jpg',
    fr: ['Trouvez un ordinateur adapté à votre besoin', 'HUS met sa formation et son expertise à votre service.'],
    en: ['Find a computer that fits your needs', 'HUS puts its training and expertise at your service.'] },
  { image: '/images/hero-2.jpg',
    fr: ['Un PC pour chaque métier', 'Génie civil, comptabilité, design ou développement : HUS vous aide à choisir la bonne machine.'],
    en: ['A PC for every profession', 'Civil engineering, accounting, design or development: HUS helps you choose the right machine.'] },
  { image: '/images/hero-3.jpg',
    fr: ['HUS entretient et répare votre matériel', 'Dépannage, entretien et maintenance informatique.'],
    en: ['HUS services and repairs your equipment', 'Troubleshooting, servicing and IT maintenance.'] },
  { image: '/images/hero-4.jpg',
    fr: ['HUS équipe aussi les entreprises', 'Équipements et packs bureautiques personnalisés pour les professionnels.'],
    en: ['HUS equips businesses too', 'Custom equipment and office packs for professionals.'] },
]

const Band = styled.div`
  position: relative;
  overflow: hidden;
  padding: 36px 20px 76px;
  text-align: center;
  color: #fff;
  font: 700 clamp(1.6rem, 4vw, 2.6rem) 'Barlow Semi Condensed', sans-serif;
  svg { position: absolute; left: 0; bottom: -1px; width: 100%; height: 70px; }
  background: var(--green);
`

const Wrap = styled.section`
  background: var(--soft);
  .inner { display: grid; gap: 24px; align-items: center; max-width: 1180px; margin: auto; padding: 32px 20px; }
  .text { display: flex; flex-direction: column; min-height: 260px; }
  h1 { font-size: clamp(1.8rem, 3.5vw, 2.6rem); margin-bottom: 16px; }
  .nav { display: flex; align-items: center; gap: 2px; margin-top: auto; padding-top: 20px; }
  .nav button { min-width: 44px; border: 0; border-bottom: 3px solid transparent; background: none; color: var(--ink); cursor: pointer; font-weight: 600; }
  .nav button[aria-current='true'] { border-bottom-color: var(--yellow); }
  @media (min-width: 800px) { .inner { grid-template-columns: 1fr 1fr; } }
`

export default function Hero() {
  const { i18n } = useTranslation()
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  const [title, text] = slide[i18n.language === 'en' ? 'en' : 'fr']
  const move = (step) => setIndex((index + step + slides.length) % slides.length)

  return <>
    <Band>
      Build the future that suits you
      <svg viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30 Q300 72 1000 0 V70 H0Z" fill="var(--yellow)" />
        <path d="M0 37 Q300 80 1000 9 V70 H0Z" fill="var(--soft)" />
      </svg>
    </Band>
    <Wrap>
      <div className="inner">
        <div className="text">
          <div aria-live="polite">
            <h1>{title}</h1>
            <p>{text}</p>
          </div>
          <div className="nav">
            <button aria-label={i18n.language === 'en' ? 'Previous' : 'Précédent'} onClick={() => move(-1)}><ChevronLeft /></button>
            {slides.map((s, n) => <button key={s.image} aria-current={n === index} onClick={() => setIndex(n)}>{n + 1}</button>)}
            <button aria-label={i18n.language === 'en' ? 'Next' : 'Suivant'} onClick={() => move(1)}><ChevronRight /></button>
          </div>
        </div>
        <Img key={slide.image} src={slide.image} alt={title} />
      </div>
    </Wrap>
  </>
}
