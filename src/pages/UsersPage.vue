<!-- src/views/UsersView.vue -->
<template>
  <div class="users-dashboard">
    <!-- Левое меню -->
    <aside class="sidebar">
        <div class="logo">
        <img src="~assets/rt-mini.svg" alt="Ростелеком" />
        </div>

        <q-btn
            flat
            @click="handleDirectories"
            class="btn-directories full-width q-mb-sm"
            style="border-color: #7700FF; color: #7700FF; margin-bottom:5px; font-weight: 500;"
        >
            Справочники
        </q-btn>

        <q-btn
            unelevated
            @click="handleUsers"
            class="btn-users"
            style="background: #7700FF; color: white; margin-bottom:5px; font-weight: 500;"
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
      <!-- Верхняя панель: роли -->
      <section class="roles-panel">
        <div class="role-card">
          <span>Администратор</span>
          <button class="edit-btn">✏️</button>
        </div>
        <div class="role-card">
          <span>Аналитик</span>
          <button class="edit-btn">✏️</button>
        </div>
        <div class="role-card">
          <span>Пользователь</span>
          <button class="edit-btn">✏️</button>
        </div>
        <div class="role-card create-role">
          <span>Создать новую роль</span>
          <button class="edit-btn">✏️</button>
        </div>
      </section>

      <!-- История -->
        <section class="bottom-section">
        <HistoryPanel />
        
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

import HeaderBar from 'src/components/HeaderBar.vue'
import HistoryPanel from 'src/components/HistoryPanel.vue'

const handleDirectories = () => {
  router.push('/adminPanel')
}

const handleExit = () => {
    router.push('/main')
}
</script>

<style scoped>
.users-dashboard {
  display: flex;
  width: 100%;
  height: 100vh;
}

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

.logo img {
  margin-right: 8px;
}

.menu ul {
  list-style: none;
  padding: 0 20px;
  margin: 0;
}

.menu li a {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-radius: 8px;
  color: #666;
  text-decoration: none;
  margin-bottom: 8px;
  transition: all 0.2s;
}

.menu li a span {
  margin-right: 8px;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f9fafb;
}

.roles-panel {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.role-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px 16px;
  min-width: 200px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: transform 0.2s;
}

.role-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.role-card.create-role {
  background: #f3f4f6;
  border-color: #d1d5db;
  color: #333;
}

.role-card.create-role:hover {
  background: #e5e7eb;
}

.edit-btn {
  background: transparent;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #999;
  transition: color 0.2s;
}

.edit-btn:hover {
  color: #6f42c1;
}

.chart-section {
  margin-bottom: 20px;
}

.chart-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 20px;
  position: relative;
}

.chart-header {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 10px;
}

.legend {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #666;
}

.legend .dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 4px;
}

.chart-placeholder {
  height: 200px;
  position: relative;
  background: #f8f9fa;
  border-radius: 6px;
  overflow: hidden;
}

.chart-placeholder svg {
  max-width: 100%;
  max-height: 100%;
}

.bottom-section {
  display: flex;
  gap: 20px;
  height: calc(100vh - 500px);
}

.history-panel {
  flex: 1;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 20px;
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

.chart-panel {
  flex: 1;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chart-panel h3 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #333;
  font-size: 16px;
}

.chart-panel .chart-placeholder {
  flex: 1;
}
</style>