import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { LEGAL_DOC_IDS } from '@/lib/legalRoutes'
import { LegalDocView } from './LegalDocView'
import { LegalView } from './LegalView'
import { LEGAL_DOCS } from './legalContent'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, fallback?: string) => fallback ?? key,
    i18n: { language: 'ru' },
  }),
}))

function renderLegal(path: string) {
  return render(
    <MemoryRouter basename="/mini_app" initialEntries={[`/mini_app${path}`]}>
      <Routes>
        <Route path="/legal" element={<LegalView />} />
        <Route path="/legal/:docId" element={<LegalDocView />} />
      </Routes>
    </MemoryRouter>,
  )
}

afterEach(cleanup)

describe('public legal views', () => {
  it('renders real links and opens the corresponding document without a session', () => {
    const { container } = renderLegal('/legal')
    for (const id of LEGAL_DOC_IDS) {
      expect(container.querySelector(`a[href="/mini_app/legal/${id}"]`)).not.toBeNull()
    }

    fireEvent.click(screen.getByRole('link', { name: LEGAL_DOCS.privacy.title }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(LEGAL_DOCS.privacy.title)
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href'))
      .toMatch(/\/mini_app\/legal\/privacy$/)

    fireEvent.click(screen.getByRole('link', { name: 'redesign.home.back' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('redesign.legal.title')
  })

  it.each(LEGAL_DOC_IDS)('renders the %s deep link without a session', (id) => {
    renderLegal(`/legal/${id}`)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(LEGAL_DOCS[id].title)
  })
})
