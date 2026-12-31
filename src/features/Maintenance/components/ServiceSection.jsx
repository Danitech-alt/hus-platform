import { useTranslation } from 'react-i18next'
import { Img } from '../../../components'
import * as S from '../Maintenance.styles'

export default function ServiceSection({ service, index }) {
  const { t } = useTranslation()

  return (
    <S.ServiceCard>
      <S.ServiceContent>
        <S.ServiceNumber>
          {String(index + 1).padStart(2, '0')}
        </S.ServiceNumber>

        <h2>{t(`${service.id}Title`)}</h2>

        <S.ImageWrapper>
          <Img
            src={service.image}
            alt={t(`${service.id}Title`)}
          />
        </S.ImageWrapper>

        <p>{t(`${service.id}Description`)}</p>

        <S.ServiceList>
          {service.items.map((item) => (
            <li key={item}>
              <span aria-hidden="true">✓</span>
              {t(item)}
            </li>
          ))}
        </S.ServiceList>
      </S.ServiceContent>
    </S.ServiceCard>
  )
}