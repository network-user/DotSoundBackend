import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AdminProvider } from '@/components/Admin/AdminContext'
import { OfflineErrorBoundary } from '@/components/OfflineErrorBoundary/OfflineErrorBoundary'
import { LazyMotion, domAnimation } from '@/lib/motion'
import { LikesProvider } from '@/store/LikesContext'
import { PlayerProvider } from '@/store/PlayerContext'
import { PrefetchProvider } from '@/store/PrefetchContext'
import { SoundProvider } from '@/store/SoundContext'
import { App } from './App'

export function AppRoot() {
  return (
    <StrictMode>
      <OfflineErrorBoundary>
        <LazyMotion features={domAnimation}>
          <BrowserRouter basename="/mini_app">
            <SoundProvider>
              <AdminProvider>
                <PrefetchProvider>
                  <PlayerProvider>
                    <LikesProvider>
                      <App />
                    </LikesProvider>
                  </PlayerProvider>
                </PrefetchProvider>
              </AdminProvider>
            </SoundProvider>
          </BrowserRouter>
        </LazyMotion>
      </OfflineErrorBoundary>
    </StrictMode>
  )
}
