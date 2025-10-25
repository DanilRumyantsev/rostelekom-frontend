<template>
  <div class="dashboard-container">
    <!-- Левое меню -->
    <aside class="sidebar">
        <div class="logo">
        <img src="~assets/rt-mini.svg" alt="Ростелеком" />
        </div>

        <q-btn
            unelevated
            @click="handleDirectories"
            class="btn-directories full-width q-mb-sm"
            style="background: #7700FF; color: white; margin-bottom:5px; font-weight: 500;"
        >
            Справочники
        </q-btn>

        <q-btn
            flat
            @click="handleUsers"
            class="btn-users"
            style="border-color: #7700FF; color: #7700FF; margin-bottom:5px; font-weight: 500;"
        >
            Пользователи
        </q-btn>

        <q-btn
            flat
            @click="handleExit"
            class="btn-exit"
            style="border-color: #7700FF; color: #7700FF; margin-bottom:5px; font-weight: 500;"
        >
            Выход
        </q-btn>
    </aside>

    <!-- Основное содержимое -->
    <main class="main-content">
      <!-- <Шапка /> -->
        <HeaderBar />
      <!-- Блоки статистики -->
      <section class="stats-grid">
        <StatCard v-for="stat in stats" :key="stat.label" :value="stat.value" :label="stat.label" />
      </section>

      <!-- История -->
      <section class="bottom-section">
        <HistoryPanel />
        
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import { useRouter } from 'vue-router'

const router = useRouter()

import HeaderBar from 'src/components/HeaderBar.vue'
import StatCard from 'src/components/StatCard.vue'
import HistoryPanel from 'src/components/HistoryPanel.vue'

// Данные для карточек статистики
const stats = ref([
  { value: 13, label: 'Справочник проектов' },
  { value: 4, label: 'Справочник услуг' },
  { value: 7, label: 'Справочник сегментов' },
  { value: 11, label: 'Справочник этапов' },
  { value: 5, label: 'Справочник платежей' },
  { value: 3, label: 'Справочник статусов' }
])

const handleUsers = () => {
  router.push('/users')
}

const handleExit = () => {
    router.push('/main')
}

</script>

<style scoped>

.dashboard-container {
  display: flex;
  width: 100%;
  height: 100%;
}

/* sidebar */
.sidebar {
  width: 274px;
  background: #fff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  padding: 20px 10px;
  height: 100vh;
}

.logo {
    margin: 23px;
}

.menu ul {
  list-style: none;
  padding: 0 20px;
  margin: 0;
}

.logout-btn:hover {
  background: #6f42c1;
  color: white;
}

.logout-btn span {
  margin-right: 8px;
}


/* main */

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f9fafb;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.bottom-section {
  display: flex;
  gap: 20px;
  height: calc(100vh - 400px);
}

.chart-panel {
  flex: 1;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.chart-panel h3 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #333;
  font-size: 16px;
}

.chart-placeholder {
  flex: 1;
  position: relative;
  background: #f8f9fa;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.chart-placeholder svg {
  max-width: 100%;
  max-height: 100%;
}
</style>