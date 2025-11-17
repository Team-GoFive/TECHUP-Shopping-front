<template>
  <div class="app-root">
    <HeaderLayout />
    <RouterView />
  </div>
</template>

<script setup lang="ts">
  import HeaderLayout from '@/views/layouts/HeaderLayout.vue';
</script>

<style scoped>
  .app-root {
    min-height: 100vh;
    width: 100%;
    background: #ffffff;
  }
</style>
