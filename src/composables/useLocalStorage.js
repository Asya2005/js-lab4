import { ref, watch } from 'vue'

/**
 * Універсальний composable для синхронізації реактивного значення з localStorage.
 * Дані серіалізуються в JSON при кожній зміні та зчитуються назад при ініціалізації.
 */
export function useLocalStorage(key, defaultValue) {
  let initial = defaultValue

  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      initial = JSON.parse(raw)
    }
  } catch (e) {
    console.warn(`Не вдалося прочитати localStorage["${key}"]`, e)
  }

  const data = ref(initial)

  watch(
    data,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (e) {
        console.warn(`Не вдалося записати localStorage["${key}"]`, e)
      }
    },
    { deep: true }
  )

  return data
}
