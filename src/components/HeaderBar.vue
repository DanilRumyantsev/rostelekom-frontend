<template>
  <header class="header">
    <div class="header-left">
      
    </div>
    <div class="header-right">
      
    <div class="menu">
      <q-btn> 
        Настройки
      </q-btn>
      <q-btn
      @click="handlePanel()"> 
        Панель администратора
      </q-btn>
      <q-btn> 
        Сменить пользователя
      </q-btn>
      <q-btn> 
        Выйти
      </q-btn>
    </div>
    
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handlePanel = () => {
    router.push('/adminPanel')
}

</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 20px;
}
 
.header-right {
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #666;
  margin-left: 12px;
  padding: 8px;
  border-radius: 4px;
  transition: background 0.2s;
}

.q-btn {
  margin-right: 10px;
}

</style>