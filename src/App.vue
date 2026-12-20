<script setup>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
</script>

<template>
  <div class="layout">
    <AppHeader />
    <main class="layout__content">
      <RouterView :key="$route.fullPath" />
    </main>
    <AppFooter />
  </div>
</template>