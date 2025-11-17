<template>
  <div class="login-page">
    <div class="login-box">
      <h2 class="login-title">로그인</h2>
      <form @submit.prevent="onSubmit">
        <!-- prettier-ignore -->
        <input 
          v-model="email" 
          type="text" 
          placeholder="Email" 
        />
        <input v-model="password" type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const password = ref('')

const onSubmit = (): void => {
  console.log('Login clicked!')
}
</script>

<style scoped>
.login-page {
  height: 100vh;
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
  padding-top: 60px;
  box-sizing: border-box;
}

.login-box {
  width: 340px;
  padding: 32px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.login-title {
  color: #000000;
  margin-bottom: 20px;
}

input {
  width: 100%;
  margin: 10px 0;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  outline: none;
  font-size: 14px;
}

button {
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  border: none;
  background: #42b883;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background: #359c70;
}
</style>
