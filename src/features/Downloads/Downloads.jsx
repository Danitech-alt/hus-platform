
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Download, Cpu, MemoryStick, HardDrive, Monitor } from 'lucide-react'

import downloads from '../../data/downloads'
import * as S from './Downloads.styles'

const categories = [
  'all',
  'officeTools',
  'multimedia',
  'compression',
  'browsers',
  'development',
  'drivers',
  'civilEngineering',
  'designTools'
]

export default function Downloads() {
  const { t, i18n } = useTranslation()

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'

  const filteredDownloads = useMemo(() => {
    const query = search.trim().toLowerCase()

    return downloads.filter((software) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        software.category === selectedCategory

      const matchesSearch =
        !query ||
        software.name.toLowerCase().includes(query) ||
        software.description[language].toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [search, selectedCategory, language])

  return (
    <S.Page>
      <S.Hero>
        <span>{t('downloads')}</span>
        <h1>{t('downloadsTitle')}</h1>
        <p>{t('downloadsDescription')}</p>
      </S.Hero>

      <S.Content>
        <S.SearchWrapper>
          <Search size={21} />
          <input
            type="search"
            className="field"
            placeholder={t('downloadsSearch')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={t('downloadsSearch')}
          />
        </S.SearchWrapper>

        <S.CategoryTitle>{t('downloadsCategories')}</S.CategoryTitle>

        <S.Categories>
          {categories.map((category) => (
            <S.CategoryButton
              key={category}
              type="button"
              $active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {t(category)}
            </S.CategoryButton>
          ))}
        </S.Categories>

        <S.ResultsInfo>
          {filteredDownloads.length} {language === 'fr' ? 'logiciel(s)' : 'software item(s)'}
        </S.ResultsInfo>

        {filteredDownloads.length > 0 ? (
          <S.Grid>
            {filteredDownloads.map((software) => (
              <S.SoftwareCard key={software.id}>
                <S.CardHeader>
                  <S.SoftwareIcon>
                    {software.name.charAt(0)}
                  </S.SoftwareIcon>

                  <S.SoftwareInfo>
                    <h3>{software.name}</h3>
                    <span>{t(software.category)}</span>
                  </S.SoftwareInfo>
                </S.CardHeader>

                <S.Description>
                  {software.description[language]}
                </S.Description>

                <S.License $paid={software.license === 'paid'}>
                  {t(software.license === 'paid' ? 'paidSoftware' : 'freeSoftware')}
                </S.License>

                <S.Requirements>
                  <h4>{t('minimumRequirements')}</h4>

                  <S.Requirement>
                    <Monitor size={17} />
                    <span>{t('operatingSystem')} : {software.platform}</span>
                  </S.Requirement>

                  <S.Requirement>
                    <Cpu size={17} />
                    <span>{t('processor')} : {software.processor}</span>
                  </S.Requirement>

                  <S.Requirement>
                    <MemoryStick size={17} />
                    <span>{t('ram')} : {software.ram}</span>
                  </S.Requirement>

                  <S.Requirement>
                    <HardDrive size={17} />
                    <span>{t('storage')} : {software.storage}</span>
                  </S.Requirement>
                </S.Requirements>

                <S.DownloadActions>
                  {software.available !== false && software.officialUrl ? (
                    <a
                      href={software.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                    >
                      <Download size={17} />
                      {t('download')}
                    </a>
                  ) : (
                    <button className="btn alt" disabled>
                      {t('soon')}
                    </button>
                  )}
                </S.DownloadActions>
              </S.SoftwareCard>
            ))}
          </S.Grid>
        ) : (
          <S.Empty>
            <Search size={35} />
            <p>{t('downloadsEmpty')}</p>
          </S.Empty>
        )}

        <S.Note>{t('requirementsNote')}</S.Note>
      </S.Content>
    </S.Page>
  )
}
