import { ref } from 'vue'

// Спільний реактивний список подій — один екземпляр на весь застосунок,
// тому будь-який компонент, що імпортує useEvents, працює з тими самими даними
const events = ref([
  {
    id: 1,
    title: 'Vue Conf Kharkiv',
    category: 'Конференція',
    date: '2026-09-14',
    color: '#8b5cf6',
    description: 'Доповіді про Composition API, продуктивність та екосистему Vue 3 від практикуючих розробників.'
  },
  {
    id: 2,
    title: 'Frontend Meetup',
    category: 'Мітап',
    date: '2026-09-21',
    color: '#22c55e',
    description: 'Неформальна зустріч фронтенд-розробників: доповіді, нетворкінг та піца.'
  },
  {
    id: 3,
    title: 'Async JS Hackathon',
    category: 'Хакатон',
    date: '2026-10-05',
    color: '#f97316',
    description: '24 години на створення застосунку з активним використанням асинхронного JavaScript.'
  },
  {
    id: 4,
    title: 'State Management Workshop',
    category: 'Воркшоп',
    date: '2026-10-18',
    color: '#3b82f6',
    description: 'Практичне заняття з організації стану у Vue-застосунках: від composables до Pinia.'
  }
])

export function useEvents() {
  function getEventById(id) {
    return events.value.find(e => e.id === Number(id))
  }

  return {
    events,
    getEventById
  }
}
