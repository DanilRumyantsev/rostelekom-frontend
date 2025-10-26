<template>
  <div class="history-panel">
    <h3>История взаимодействий</h3>
    <ul class="history-list">
      <li v-for="(item, index) in history" :key="index">{{ item }}</li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const history = ref([
  'Администратор Данил удалил базу данных.',
  'Пользователь “Зоя” получила роль пользователь.',
  'Пользователь “Зоя” получила роль пользователь.',
  'Превышено время ожидания регистрации!',
  'Пользователь “Зоя” получила роль пользователь.',
  'Пользователь “Зоя” получила роль пользователь.',
  'Системная ошибка!',
  'Пользователь “Зоя” получила роль пользователь.',
  'Пользователь “Зоя” получила роль пользователь.',
  'Системная ошибка!'
])
</script>

<style scoped>
.history-panel {
  flex: 1;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 20px;
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.history-panel h3 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #333;
  font-size: 16px;
}

.history-list {
  list-style: none;
  padding: 0;
  margin: 0;
  overflow-y: auto;
  max-height: 100%;
}

.history-list li {
  padding: 10px 12px;
  border-bottom: 1px solid #f3f4f6;
  font-size: 14px;
  color: #333;
  word-break: break-word;
}

.history-list li:last-child {
  border-bottom: none;
}
</style>