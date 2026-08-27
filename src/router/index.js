import { createRouter, createWebHistory } from 'vue-router'
import EventListView from '../views/EventListView.vue'
import EventDetailView from '../views/EventDetailView.vue'
import EventRegisterView from '../views/EventRegisterView.vue'

const routes = [
  {
    path: '/',
    name: 'event-list',
    component: EventListView,
    meta: { keepAlive: true }
  },
  {
    path: '/events/:id',
    name: 'event-detail',
    component: EventDetailView,
    props: true
  },
  {
    path: '/events/:id/register',
    name: 'event-register',
    component: EventRegisterView,
    props: true
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
