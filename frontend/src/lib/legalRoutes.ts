export const LEGAL_DOC_IDS = [
  'terms',
  'privacy',
  'copyright',
  'upload-rules',
  'rightsholders',
  'anti-abuse-signals',
] as const

export type LegalDocId = (typeof LEGAL_DOC_IDS)[number]

export function isLegalDocId(value: string): value is LegalDocId {
  return LEGAL_DOC_IDS.some((id) => id === value)
}

// Receives a normalized, basename-free path (see normalizeAppPath).
export function isPublicLegalPath(path: string): boolean {
  return path === '/legal' ||
    (path.startsWith('/legal/') && isLegalDocId(path.slice('/legal/'.length)))
}
