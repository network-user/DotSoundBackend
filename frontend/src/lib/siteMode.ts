export type SiteMode = 'app' | 'maintenance'

export type MaintenanceContacts = {
  email: string | null
  telegramUrl: string | null
}

const MAINTENANCE_MODE = 'maintenance'

function readSiteEnv(name: keyof ImportMetaEnv): string | null {
  try {
    const value = import.meta.env[name]
    return typeof value === 'string' && value.trim()
      ? value.trim()
      : null
  } catch {
    return null
  }
}

export function getSiteMode(): SiteMode {
  try {
    const value = import.meta.env.VITE_SITE_MODE
      ?.trim()
      .toLowerCase()
    return value === MAINTENANCE_MODE
      ? MAINTENANCE_MODE
      : 'app'
  } catch {
    return 'app'
  }
}

export function getMaintenanceContacts(): MaintenanceContacts {
  return {
    email: readSiteEnv('VITE_MAINTENANCE_EMAIL'),
    telegramUrl: readSiteEnv('VITE_MAINTENANCE_TELEGRAM_URL'),
  }
}
