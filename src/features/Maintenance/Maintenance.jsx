
import { useTranslation } from 'react-i18next'
import { wa } from '../../services'
import maintenanceServices from '../../data/maintenance'
import ServiceSection from './components/ServiceSection'
import * as S from './Maintenance.styles'

export default function Maintenance() {
  const { t } = useTranslation()

  return (
    <>
      <S.Hero>
        <div>
          <span>{t('maintenanceEyebrow')}</span>
          <h1>{t('maintenanceHeroTitle')}</h1>
          <p>{t('maintenanceHeroDescription')}</p>

          <a
            className="btn"
            href={wa(t('maintenanceRequestGeneral'))}
            target="_blank"
            rel="noreferrer"
          >
            {t('requestIntervention')}
          </a>
        </div>
      </S.Hero>

      <S.Intro>
        <span>{t('ourServices')}</span>
        <h2>{t('maintenanceSectionTitle')}</h2>
        <p>{t('maintenanceSectionDescription')}</p>
      </S.Intro>

      <S.Services>
        {maintenanceServices.map((service, index) => (
          <ServiceSection
            key={service.id}
            service={service}
            index={index}
          />
        ))}
      </S.Services>

      <S.ProcessSection>
        <h2>{t('interventionProcess')}</h2>
        <p>{t('interventionProcessDescription')}</p>

        <S.ProcessGrid>
          {[1, 2, 3, 4].map((step) => (
            <S.ProcessCard key={step}>
              <span>{String(step).padStart(2, '0')}</span>
              <h3>{t(`process${step}Title`)}</h3>
              <p>{t(`process${step}Description`)}</p>
            </S.ProcessCard>
          ))}
        </S.ProcessGrid>
      </S.ProcessSection>

      <S.ContactSection>
        <h2>{t('maintenanceContactTitle')}</h2>
        <p>{t('maintenanceContactDescription')}</p>

        <a
          className="btn"
          href={wa(t('maintenanceRequestGeneral'))}
          target="_blank"
          rel="noreferrer"
        >
          {t('requestIntervention')}
        </a>
      </S.ContactSection>
    </>
  )
}
