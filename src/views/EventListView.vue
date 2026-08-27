<script setup>
import { useEvents } from '../composables/useEvents'

const { events } = useEvents()

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('uk-UA')
}
</script>

<template>
  <div>
    <h1>Найближчі події</h1>

    <div class="grid">
      <div v-for="event in events" :key="event.id" class="card">
        <div class="banner" :style="{ background: event.color }">
          <span class="banner-title">{{ event.title }}</span>
        </div>

        <div class="card-body">
          <span class="tag">{{ event.category }}</span>
          <h3>{{ event.title }}</h3>
          <span class="date">{{ formatDate(event.date) }}</span>
          <p class="desc">{{ event.description }}</p>

          <div class="actions">
            <RouterLink :to="`/events/${event.id}`" class="btn secondary">Деталі</RouterLink>
            <RouterLink :to="`/events/${event.id}/register`" class="btn primary">Реєстрація</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  color: #fff;
  margin: 0 0 20px;
  font-size: 1.4rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 18px;
}

.card {
  background: #1c1c24;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.banner {
  height: 90px;
  display: flex;
  align-items: flex-end;
  padding: 12px;
}

.banner-title {
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
  font-size: 0.9rem;
}

.card-body {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tag {
  align-self: flex-start;
  background: #2a2a35;
  color: #ccc;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
}

h3 {
  margin: 4px 0 0;
  color: #fff;
  font-size: 1.05rem;
}

.date {
  color: #888;
  font-size: 0.8rem;
}

.desc {
  color: #aaa;
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 4px 0 8px;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}

.btn {
  flex: 1;
  text-align: center;
  padding: 8px 0;
  border-radius: 8px;
  text-decoration: none;
  font-size: 0.85rem;
}

.btn.secondary {
  background: #2a2a35;
  color: #ccc;
}

.btn.primary {
  background: #f0a020;
  color: #1c1c24;
  font-weight: 600;
}
</style>
