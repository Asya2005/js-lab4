<script setup>
import { reactive, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEvents } from '../composables/useEvents'
import { useRegistrations } from '../composables/useRegistrations'

const route = useRoute()
const router = useRouter()
const { getEventById } = useEvents()
const { register } = useRegistrations()

const event = computed(() => getEventById(route.params.id))

const form = reactive({
  name: '',
  email: ''
})

const errors = reactive({
  name: '',
  email: ''
})

const isSubmitting = ref(false)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate() {
  errors.name = ''
  errors.email = ''
  let valid = true

  if (!form.name.trim()) {
    errors.name = 'Вкажіть ваше ім\'я'
    valid = false
  }

  if (!form.email.trim()) {
    errors.email = 'Вкажіть email'
    valid = false
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Некоректний формат email'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (!validate() || isSubmitting.value) return

  isSubmitting.value = true

  // Оптимістичний інтерфейс: одразу переходимо на сторінку деталей —
  // запис уже з'явиться там зі статусом "очікує підтвердження",
  // а сама реєстрація (з можливим відкатом) триває асинхронно у фоні
  const eventId = event.value.id
  router.push(`/events/${eventId}`)

  await register(eventId, { name: form.name.trim(), email: form.email.trim() })
}
</script>

<template>
  <div>
    <RouterLink :to="event ? `/events/${event.id}` : '/'" class="back-link">← Назад</RouterLink>

    <div v-if="!event" class="not-found">
      Подію з таким ідентифікатором не знайдено.
    </div>

    <div v-else class="layout">
      <div class="banner" :style="{ background: event.color }">
        <span class="banner-title">{{ event.title }}</span>
        <span class="banner-date">{{ new Date(event.date).toLocaleDateString('uk-UA') }}</span>
      </div>

      <form class="form-card" @submit.prevent="handleSubmit">
        <h2>Реєстрація</h2>
        <p class="hint">Заповніть форму, і ми додамо вас до списку учасників</p>

        <label class="field">
          <span class="label">Ім'я</span>
          <input v-model="form.name" type="text" class="input" placeholder="Ваше ім'я" />
          <span v-if="errors.name" class="error">{{ errors.name }}</span>
        </label>

        <label class="field">
          <span class="label">Email</span>
          <input v-model="form.email" type="email" class="input" placeholder="you@example.com" />
          <span v-if="errors.email" class="error">{{ errors.email }}</span>
        </label>

        <button type="submit" class="submit-btn" :disabled="isSubmitting">
          {{ isSubmitting ? 'Реєструємо...' : 'Зареєструватися' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  color: #f0a020;
  text-decoration: none;
  margin-bottom: 16px;
}

.not-found {
  color: #aaa;
  text-align: center;
  padding: 40px 0;
}

.layout {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 420px;
}

.banner {
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.banner-title {
  color: #fff;
  font-weight: 700;
}

.banner-date {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.85rem;
}

.form-card {
  background: #1c1c24;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

h2 {
  margin: 0;
  color: #fff;
  font-size: 1.1rem;
}

.hint {
  margin: 0;
  color: #888;
  font-size: 0.85rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  color: #aaa;
  font-size: 0.85rem;
}

.input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #3a3a45;
  background: #2a2a35;
  color: #fff;
  font-size: 0.95rem;
}

.error {
  color: #f87171;
  font-size: 0.8rem;
}

.submit-btn {
  margin-top: 6px;
  padding: 11px 0;
  border: none;
  border-radius: 8px;
  background: #f0a020;
  color: #1c1c24;
  font-weight: 600;
  cursor: pointer;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: default;
}
</style>
