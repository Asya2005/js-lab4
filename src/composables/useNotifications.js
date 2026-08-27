import { ref } from 'vue'

// Спільна черга сповіщень — використовується composable useRegistrations
// для звіту про результат операції та компонентом NotificationHost для показу
const notifications = ref([])
let nextId = 1

export function useNotifications() {
  function notify(message, type = 'info', duration = 3500) {
    const id = nextId++
    notifications.value.push({ id, message, type })

    setTimeout(() => {
      notifications.value = notifications.value.filter(n => n.id !== id)
    }, duration)
  }

  return {
    notifications,
    notify
  }
}
