import { i18nReady } from '@/lib/i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { api } from '@/lib/api'
import { installGlassPerformanceClass } from '@/lib/glassPerformance'
import { installViewportListener } from '@/lib/telegram'
import { installOnlineFlush } from '@/lib/pendingEvents'
import { captureBeforeInstallPrompt } from '@/lib/pwaInstall'
import { LazyMotion, domAnimation } from '@/lib/motion'
import { OfflineErrorBoundary } from '@/components/OfflineErrorBoundary/OfflineErrorBoundary'
import {
  isStaleBuildError,
  recoverFromStaleBuild,
} from '@/lib/staleBuildRecovery'
import { MaintenanceScreen } from './components/MaintenanceScreen/MaintenanceScreen'
import { getSiteMode } from './lib/siteMode'
import './styles/tokens.css'
import './styles/global.css'
import './styles/animations.css'
import './styles/components.css'
import './styles/redesign-shared.css'
import './styles/redesign-player.css'
import './styles/redesign-nav.css'
import './styles/redesign-library.css'
import './styles/redesign-tracks.css'
import './styles/maintenance.css'

const isMaintenanceMode = getSiteMode() === 'maintenance'
const bootSearch = new URLSearchParams(window.location.search)
const forceUnregisterSw = bootSearch.get('nosw') === '1'

if (!isMaintenanceMode) {
  installGlassPerformanceClass()
  installViewportListener()
  installOnlineFlush()
  captureBeforeInstallPrompt()

  window.addEventListener('unhandledrejection', (event) => {
    console.error('[unhandledRejection]', event.reason)
    recoverFromStaleBuild(event.reason)
  })
  window.addEventListener('error', (event) => {
    if (event.error) console.error('[globalError]', event.error)
    if (isStaleBuildError(event.error || event.message)) {
      recoverFromStaleBuild(event.error || event.message)
    }
  })
  window.addEventListener('vite:preloadError', (event) => {
    recoverFromStaleBuild(event)
  })

  void api.restoreSession()
}

function scheduleServiceWorkerRegistration(): void {
  if (!import.meta.env.PROD) return
  if (forceUnregisterSw) return
  if (!('serviceWorker' in navigator)) return
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
  const url = `${base}sw.js`
  const scope = base
  const register = () => {
    void navigator.serviceWorker
      .register(url, { scope })
      .catch(() => {})
  }
  const delayMs = 4000
  if (document.readyState === 'complete') {
    window.setTimeout(register, delayMs)
  } else {
    window.addEventListener(
      'load',
      () => window.setTimeout(register, delayMs),
      { once: true },
    )
  }
}

if (
  (import.meta.env.DEV || forceUnregisterSw || isMaintenanceMode) &&
  'serviceWorker' in navigator
) {
  navigator.serviceWorker
    .getRegistrations()
    .then((regs) => {
      regs.forEach((r) => r.unregister())
    })
}

void i18nReady.then(() => {
  const root = createRoot(document.getElementById('root')!)
  if (isMaintenanceMode) {
    document.title = 'DotSound — технические работы'
    root.render(
      <StrictMode>
        <MaintenanceScreen />
      </StrictMode>,
    )
    return
  }

  void import('./AppRoot').then(({ AppRoot }) => {
    root.render(<AppRoot />)
  })
  scheduleServiceWorkerRegistration()
})
