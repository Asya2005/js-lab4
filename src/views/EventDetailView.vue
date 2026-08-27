<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useEvents } from '../composables/useEvents'
import { useRegistrations } from '../composables/useRegistrations'

const route = useRoute()
const { getEventById } = useEvents()
const { getForEvent } = useRegistrations()

const event = computed(() => getEventById(route.params.id))
const participants = computed(() => event.value ? getForEvent(event.value.id) : [])

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('uk-UA')
}

const statusLabels = {
  pending: 'Очікує підтвердження',
  confirmed: 'Підтверджено'
}
</script>

<template>
  <div>
    <RouterLink to="/" class="back-link">← Назад</RouterLink>

    <div v-if="!event" class="not-found">
      Подію з таким ідентифікатором не знайдено.
    </div>

    <div v-else class="layout">
      <div class="banner" :style="{ background: event.color }">
        <span class="banner-title">{{ event.title }}</span>
        <span class="banner-desc">{{ event.description }}</span>
      </div>

      <div class="info">
        <h1>{{ event.title }}</h1>
        <span class="date">{{ formatDate(event.date) }}</span>
        <p class="desc">{{ event.description }}</p>

        <RouterLink :to="`/events/${event.id}/register`" class="register-btn">
          Зареєструватися →
        </RouterLink>
      </div>
    </div>

    <div v-if="event" class="participants">
      <h2>Зареєстровані учасники</h2>

      <p v-if="participants.length === 0" class="empty">
        Поки що ніхто не зареєструвався. Будь першим!
      </p>

      <ul v-else class="participant-list">
        <li v-for="p in participants" :key="p.id" class="participant-row">
          <span>{{ p.name }}</span>
          <span class="status" :class="p.status">{{ statusLabels[p.status] }}</span>
        </li>
      </ul>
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
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

@media (max-width: 640px) {
  .layout {
    grid-template-columns: 1fr;
  }
}

.banner {
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  min-height: 160px;
}

.banner-title {
  color: #fff;
  font-weight: 700;
  font-size: 1.2rem;
}

.banner-desc {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.85rem;
}

.info {
  background: #1c1c24;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

h1 {
  margin: 0;
  color: #fff;
  font-size: 1.3rem;
}

.date {
  color: #888;
  font-size: 0.85rem;
}

.desc {
  color: #ccc;
  line-height: 1.5;
}

.register-btn {
  align-self: flex-start;
  margin-top: 8px;
  background: #f0a020;
  color: #1c1c24;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 8px;
  text-decoration: none;
}

.participants {
  background: #1c1c24;
  border-radius: 12px;
  padding: 20px;
}

h2 {
  margin: 0 0 14px;
  color: #ddd;
  font-size: 1rem;
}

.empty {
  color: #777;
}

.participant-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.participant-row {
  display: flex;
  justify-content: space-between;
  background: #2a2a35;
  padding: 10px 14px;
  border-radius: 8px;
}

.status {
  font-size: 0.8rem;
  padding: 2px 10px;
  border-radius: 999px;
}

.status.pending {
  background: #4c3a1d;
  color: #fbbf24;
}

.status.confirmed {
  background: #1d3a26;
  color: #4ade80;
}
</style>
