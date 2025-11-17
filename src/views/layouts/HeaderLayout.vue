<template>
  <header class="header-layout">
    <div class="header-content">
      <h1>TECHUP Shopping</h1>
    </div>
  </header>
</template>

<script setup lang="ts"></script>

<style scoped>
.header-layout {
  width: 100%;
  height: 60px;
  background-color: #42b883;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content h1 {
  color: white;
  font-size: 20px;
  margin: 0;
}
</style>
