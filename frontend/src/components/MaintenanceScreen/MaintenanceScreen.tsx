import { Icon } from '@/components/Icon/Icon'
import { getMaintenanceContacts } from '@/lib/siteMode'

export function MaintenanceScreen() {
  const contacts = getMaintenanceContacts()

  return (
    <main className="maintenance-screen">
      <div className="maintenance-screen__content">
        <span className="maintenance-screen__brand">
          DotSound
        </span>
        <div
          className="maintenance-screen__status"
          role="status"
        >
          <span aria-hidden="true">
            <Icon name="gear-alt" size={16} />
          </span>
          Технические работы
        </div>
        <h1 className="maintenance-screen__title">
          Сервис временно недоступен
        </h1>
        <p className="maintenance-screen__message">
          Мы обновляем DotSound. Пожалуйста, попробуйте снова
          немного позже.
        </p>
        {(contacts.telegramUrl || contacts.email) && (
          <div className="maintenance-screen__contacts">
            {contacts.telegramUrl && (
              <a
                className="maintenance-screen__contact"
                href={contacts.telegramUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Icon name="source-telegram" size={18} />
                Telegram
              </a>
            )}
            {contacts.email && (
              <a
                className="maintenance-screen__contact"
                href={`mailto:${contacts.email}`}
              >
                <Icon name="email" size={18} />
                Email
              </a>
            )}
          </div>
        )}
        <button
          className="maintenance-screen__refresh"
          type="button"
          onClick={() => window.location.reload()}
        >
          Обновить страницу
        </button>
      </div>
    </main>
  )
}
