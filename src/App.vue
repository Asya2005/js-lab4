<script setup>
import NotificationHost from './components/NotificationHost.vue'
</script>

<template>
  <div class="app">
    <header class="topbar">
      <span class="brand">Події</span>
      <RouterLink to="/" class="nav-link">Список подій</RouterLink>
    </header>

    <main class="content">
      <RouterView v-slot="{ Component, route }">
        <KeepAlive>
          <component :is="Component" v-if="route.meta.keepAlive" :key="route.name" />
        </KeepAlive>
        <component :is="Component" v-if="!route.meta.keepAlive" :key="route.fullPath" />
      </RouterView>
    </main>

    <NotificationHost />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: #1c1c24;
  border-bottom: 1px solid #2a2a35;
}

.brand {
  color: #fff;
  font-weight: 700;
}

.nav-link {
  color: #999;
  text-decoration: none;
  font-size: 0.9rem;
}

.content {
  flex: 1;
  padding: 24px;
  max-width: 960px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}
</style>
