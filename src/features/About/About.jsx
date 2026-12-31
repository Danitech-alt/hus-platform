import { useTranslation } from 'react-i18next'
import { Img } from '../../components'
import { wa } from '../../services'
import * as S from './About.styles'

export default function About() {
  const { t } = useTranslation()

  return (
    <S.Page>
      {/* 01. HERO */}
      <S.Hero>
        <S.HeroContent>
          <S.Eyebrow>{t('aboutEyebrow')}</S.Eyebrow>
          <h1>{t('aboutHeroTitle')}</h1>
          <p>{t('aboutHeroDescription')}</p>
        </S.HeroContent>

        <S.HeroImage>
          <Img
            src="/images/about-hero.jpg"
            alt={t('aboutHeroImageAlt')}
          />
        </S.HeroImage>
      </S.Hero>

      {/* 02. QUI SOMMES-NOUS ? */}
      <S.SplitSection $imageRight $mobileImageFirst={false}>
        <S.SplitImage>
          <Img
            src="/images/about-company.jpg"
            alt={t('aboutCompanyImageAlt')}
          />
        </S.SplitImage>

        <S.SplitContent>
          <S.SectionNumber>01</S.SectionNumber>
          <S.Eyebrow>{t('aboutCompanyEyebrow')}</S.Eyebrow>
          <h2>{t('aboutCompanyTitle')}</h2>
          <p>{t('aboutCompanyDescription')}</p>
          <p>{t('aboutCompanyDetails')}</p>
        </S.SplitContent>
      </S.SplitSection>

      {/* 03. LE FONDATEUR */}
      <S.SplitSection $mobileImageFirst>
        <S.SplitImage>
          <Img
            src="/images/founder-simo.jpg"
            alt={t('founderName')}
          />
        </S.SplitImage>

        <S.SplitContent>
          <S.SectionNumber>02</S.SectionNumber>
          <S.Eyebrow>{t('founderEyebrow')}</S.Eyebrow>
          <h2>{t('founderTitle')}</h2>
          <h3>{t('founderName')}</h3>
          <S.Role>{t('founderRole')}</S.Role>
          <p>{t('founderBiography')}</p>

          <S.Qualifications>
            <span>{t('founderQualification')}</span>
            <span>{t('founderCertification')}</span>
            <span>{t('founderMaintenance')}</span>
            <span>{t('founderExperience')}</span>
          </S.Qualifications>
        </S.SplitContent>
      </S.SplitSection>

      {/* 04. NOS VALEURS */}
      <S.SplitSection $imageRight $mobileImageFirst={false}>
        <S.SplitImage>
          <Img
            src="/images/about-values.jpg"
            alt={t('aboutValuesImageAlt')}
          />
        </S.SplitImage>

        <S.SplitContent>
          <S.SectionNumber>03</S.SectionNumber>
          <S.Eyebrow>{t('aboutValuesEyebrow')}</S.Eyebrow>
          <h2>{t('aboutValuesTitle')}</h2>

          <S.ValuesList>
            {[1, 2, 3, 4].map((number) => (
              <S.ValueItem key={number}>
                <span>0{number}</span>
                <div>
                  <h3>{t(`aboutValue${number}Title`)}</h3>
                  <p>{t(`aboutValue${number}Description`)}</p>
                </div>
              </S.ValueItem>
            ))}
          </S.ValuesList>
        </S.SplitContent>
      </S.SplitSection>

      {/* 05. CONTACT */}
      <S.ContactSection>
        <S.ContactImage>
          <Img
            src="/images/about-contact.jpg"
            alt={t('aboutContactImageAlt')}
          />
        </S.ContactImage>

        <S.ContactContent>
          <S.Eyebrow>{t('aboutContactEyebrow')}</S.Eyebrow>
          <h2>{t('aboutContactTitle')}</h2>
          <p>{t('aboutContactDescription')}</p>

          <a
            className="btn"
            href={wa(t('aboutContactMessage'))}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('aboutContactButton')}
          </a>
        </S.ContactContent>
      </S.ContactSection>
    </S.Page>
  )
}