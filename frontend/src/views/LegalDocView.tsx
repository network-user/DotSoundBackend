import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Icon } from '@/components/Icon/Icon'
import { useBrandLabel } from '@/lib/brand'
import { isLegalDocId, type LegalDocId } from '@/lib/legalRoutes'
import { usePageSeo } from '@/lib/pageSeo'
import { LEGAL_DOCS } from './legalContent'

function LegalDocBody({
  docId,
  document,
}: {
  docId: string
  document: (typeof LEGAL_DOCS)[LegalDocId]
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const brandLabel = useBrandLabel()
  const intro = (document.intro || '').trim()

  usePageSeo({
    title: `${document.title} - ${brandLabel}`,
    description: intro ? intro.slice(0, 160) : document.title,
    path: `/legal/${docId}`,
  })

  return (
    <div className="legal-view">
      <div className="legal-header">
        <Link
          to="/legal"
          className="icon-btn"
          aria-label={t('redesign.home.back')}
          onClick={(event) => {
            if (
              location.key !== 'default' &&
              event.button === 0 &&
              !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey
            ) {
              event.preventDefault()
              navigate(-1)
            }
          }}
        >
          <Icon
            name="chevron"
            size={20}
            className="back-chevron"
          />
        </Link>
        <h1>{document.title}</h1>
      </div>

      <div className="legal-content">
        <section className="legal-section">
          <p>{document.intro}</p>
        </section>
        {document.sections.map((section) => (
          <section
            key={section.title}
            className="legal-section"
          >
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}

export function LegalDocView() {
  const { docId } = useParams()
  if (!docId || !isLegalDocId(docId)) {
    return <Navigate to="/legal" replace />
  }

  return <LegalDocBody docId={docId} document={LEGAL_DOCS[docId]} />
}
