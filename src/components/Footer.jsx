
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import {
  Home,
  Monitor,
  Smartphone,
  Headphones,
  Wrench,
  Download,
  Info,
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  FileText,
  HelpCircle,
  ArrowUp,
} from 'lucide-react'
import {
  FaFacebook,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa'

import site from '../config/siteConfig'
import { wa } from '../services'
import { paths } from './index'

const navigation = [
  ['home', paths.home, Home],
  ['about', paths.about, Info],
  ['contact', paths.contact, Mail],
]

const services = [
  ['computers', paths.computers, Monitor],
  ['phones', paths.phones, Smartphone],
  ['accessories', paths.accessories, Headphones],
  ['maintenance', paths.maintenance, Wrench],
  ['downloads', paths.downloads, Download],
]

const resources = [
  ['privacy', '/confidentialite', ShieldCheck],
  ['terms', '/conditions', FileText],
  ['help', '/aide', HelpCircle],
]

const Wrapper = styled.footer`
  position: relative;
  background: linear-gradient(120deg, var(--green), var(--deep));
  color: #fff;

  .inner {
    max-width: 1240px;
    margin: auto;
    padding: 55px 25px 25px;
  }

  /* ORGANISATION PRINCIPALE */

  .footer-grid {
    display: grid;
    grid-template-columns: 1.4fr 0.8fr 1.1fr 1.2fr;
    gap: 45px;
  }

  .footer-column {
    min-width: 0;
  }

  h3 {
    color: var(--yellow);
    font-size: 1.05rem;
    font-weight: 700;
    margin: 0 0 20px;
  }

  /* PRESENTATION */

  .brand {
    max-width: 320px;
  }

  .logo-img {
    display: block;
    width: 155px;
    max-width: 100%;
    height: auto;
    object-fit: contain;
    margin-bottom: 17px;
  }

  .description {
    display: block;
    color: #ffffffc9;
    font-size: 0.9rem;
    line-height: 1.8;
    margin: 0 0 18px;
  }

  .follow {
    color: #fff;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 12px;
  }

  /* LIENS */

  .footer-links {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .footer-links a,
  .contact-item,
  .group-link {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    color: #ffffffd9;
    text-decoration: none;
    font-size: 0.88rem;
    line-height: 1.6;
    overflow-wrap: anywhere;
    transition: color 0.2s ease, transform 0.2s ease;
  }

  .footer-links a:hover,
  .group-link:hover {
    color: var(--yellow);
    transform: translateX(3px);
  }

  .footer-links svg,
  .contact-item svg,
  .group-link svg {
    flex-shrink: 0;
    margin-top: 3px;
  }

  /* CONTACT */

  .contact-list {
    display: flex;
    flex-direction: column;
    gap: 13px;
  }

  .contact-item {
    margin: 0;
  }

  .contact-item a {
    color: inherit;
    text-decoration: none;
  }

  .contact-item a:hover {
    color: var(--yellow);
  }

  .group-link {
    margin-top: 15px;
  }

  /* RESEAUX SOCIAUX */

  .social {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 15px;
  }

  .social a {
    width: 39px;
    height: 39px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #ffffff;
    color: var(--green);
    transition: background 0.2s ease, transform 0.2s ease;
  }

  .social a:hover {
    background: var(--yellow);
    transform: translateY(-3px);
  }

  /* RESSOURCES */

  .resources {
    margin-top: 28px;
  }

  .resources h3 {
    margin-bottom: 14px;
  }

  /* BAS DU FOOTER */

  .bottom {
    border-top: 1px solid #ffffff33;
    margin: 42px 0 0;
    padding: 22px 0 5px;
    color: #ffffffb8;
    text-align: center;
    font-size: 0.83rem;
    line-height: 1.6;
  }

  /* RETOUR EN HAUT */

  .top {
    position: absolute;
    right: max(20px, calc((100% - 1240px) / 2));
    bottom: 20px;
    width: 43px;
    height: 43px;
    border: none;
    border-radius: 50%;
    background: var(--yellow);
    color: var(--deep);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: transform 0.2s ease, background 0.2s ease;
  }

  .top:hover {
    transform: translateY(-4px);
    background: #ffd34e;
  }

  /* TABLETTE */

  @media (max-width: 950px) {
    .footer-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 40px 35px;
    }

    .brand {
      max-width: 100%;
    }
  }

  /* MOBILE */

  @media (max-width: 560px) {
    .inner {
      padding: 40px 20px 25px;
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }

    .brand {
      max-width: 100%;
    }

    .logo-img {
      width: 135px;
    }

    h3 {
      margin-bottom: 14px;
    }

    .footer-links {
      gap: 11px;
    }

    .resources {
      margin-top: 25px;
    }

    .bottom {
      margin-top: 32px;
      padding: 20px 35px 5px;
    }

    .top {
      right: 15px;
      bottom: 15px;
      width: 40px;
      height: 40px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .footer-links a,
    .group-link,
    .social a,
    .top {
      transition: none;
    }
  }
`

export default function Footer() {
  const { t, i18n } = useTranslation()

  const language = i18n.resolvedLanguage?.startsWith('en')
    ? 'en'
    : 'fr'

  const column = (title, links) => (
    <div className="footer-column">
      <h3>{title}</h3>

      <div className="footer-links">
        {links.map(([key, to, Icon]) => (
          <Link key={key} to={to}>
            <Icon size={17} />
            <span>{t(key)}</span>
          </Link>
        ))}
      </div>
    </div>
  )

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <Wrapper>
      <div className="inner">
        <div className="footer-grid">

          {/* PRESENTATION HUS */}

          <div className="footer-column brand">
            <img
              className="logo-img"
              src="/images/logo-blanc.JPG"
              alt="HUS"
            />

            <p className="description">
              {t('intro')}
            </p>

            <p className="follow">
              {t('follow')}
            </p>

            <div className="social">
              {site.facebook && (
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebook size={19} />
                </a>
              )}

              {site.tiktok && (
                <a
                  href={site.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <FaTiktok size={19} />
                </a>
              )}

              <a
                href={wa(t('hello'))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={21} />
              </a>
            </div>
          </div>

          {/* NAVIGATION */}

          {column(
            language === 'en' ? 'Navigation' : 'Navigation',
            navigation
          )}

          {/* SERVICES */}

          {column(t('categories'), services)}

          {/* CONTACT ET RESSOURCES */}

          <div className="footer-column">
            <h3>{t('contact')}</h3>

            <div className="contact-list">
              {site.phone && (
                <div className="contact-item">
                  <Phone size={17} />
                  <a href={`tel:${site.phone}`}>
                    {site.phone}
                  </a>
                </div>
              )}

              {site.email && (
                <div className="contact-item">
                  <Mail size={17} />
                  <a href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </div>
              )}

              {site.address && (
                <p className="contact-item">
                  <MapPin size={17} />
                  <span>{site.address}</span>
                </p>
              )}

              {site.hours && (
                <p className="contact-item">
                  <Clock size={17} />
                  <span>{site.hours}</span>
                </p>
              )}
            </div>

            {site.whatsappGroup && (
              <a
                className="group-link"
                href={site.whatsappGroup}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={18} />
                <span>{t('group')}</span>
              </a>
            )}

            <div className="resources">
              <h3>
                {language === 'en' ? 'Resources' : 'Ressources'}
              </h3>

              <div className="footer-links">
                {resources.map(([key, to, Icon]) => (
                  <Link key={key} to={to}>
                    <Icon size={17} />
                    <span>{t(key)}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>

        <p className="bottom">
          © {new Date().getFullYear()} HUS.{' '}
          {language === 'en'
            ? 'All rights reserved.'
            : 'Tous droits réservés.'}
        </p>
      </div>

      <button
        className="top"
        type="button"
        aria-label={
          language === 'en' ? 'Back to top' : 'Retour en haut'
        }
        onClick={scrollToTop}
      >
        <ArrowUp size={20} />
      </button>
    </Wrapper>
  )
}
