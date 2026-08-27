import { useLocalStorage } from './useLocalStorage'
import { useNotifications } from './useNotifications'

// Реєстрації зберігаються як об'єкт { [eventId]: [{ id, name, email, status }] }
// і синхронізуються з localStorage через useLocalStorage — тому дані
// не втрачаються між перезавантаженнями сторінки
const registrations = useLocalStorage('event-registrations', {})

const { notify } = useNotifications()

function simulateServerRequest() {
  return new Promise((resolve, reject) => {
    const delay = 700 + Math.random() * 800
    setTimeout(() => {
      // імітація мережевого запиту з приблизно 15% ймовірністю відмови
      if (Math.random() < 0.15) {
        reject(new Error('Сервер тимчасово недоступний'))
      } else {
        resolve()
      }
    }, delay)
  })
}

export function useRegistrations() {
  function getForEvent(eventId) {
    if (!registrations.value[eventId]) {
      registrations.value[eventId] = []
    }
    return registrations.value[eventId]
  }

  // Оптимістична реєстрація: запис одразу з'являється у списку зі статусом
  // "очікує підтвердження", і лише за результатом імітованого запиту
  // або підтверджується, або відкочується назад
  async function register(eventId, { name, email }) {
    const list = getForEvent(eventId)

    const tempEntry = {
      id: Date.now(),
      name,
      email,
      status: 'pending'
    }

    list.push(tempEntry)

    try {
      await simulateServerRequest()
      const entry = list.find(r => r.id === tempEntry.id)
      if (entry) entry.status = 'confirmed'
      notify(`Реєстрацію підтверджено для ${name}`, 'success')
      return { success: true }
    } catch (err) {
      registrations.value[eventId] = list.filter(r => r.id !== tempEntry.id)
      notify(`Не вдалося підтвердити реєстрацію: ${err.message}`, 'error')
      return { success: false, error: err.message }
    }
  }

  return {
    getForEvent,
    register
  }
}
