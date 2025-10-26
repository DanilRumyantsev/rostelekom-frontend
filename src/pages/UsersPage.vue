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
            На главную
        </q-btn>
    </aside>

    <!-- Основное содержимое -->
    <main class="main-content">
        <!-- <Шапка /> -->
        <HeaderBar />
      <!-- Шапка с ролями -->
      <section class="roles-header">
        <q-btn
          v-for="role in roles"
          :key="role.id"
          unelevated
          @click="selectRole(role)"
          :class="{ 'active-role': selectedRole === role }"
          :style="{
            'border-color': selectedRole === role ? '#FF6B00' : '#e5e7eb',
            'color': selectedRole === role ? '#FF6B00' : '#333',
            'background': selectedRole === role ? '#FFF4E6' : 'white'
          }"
          class="role-btn"
        >
          {{ role.name }}
        </q-btn>

        <q-btn
          outline
          @click="createNewRole"
          style="border-color: #7700FF; color: #7700FF;"
          class="create-role-btn"
        >
          Создать новую роль
        </q-btn>
      </section>

      <!-- Чекбоксы прав -->
      <section class="permissions-section">
        <div class="permission-row">
          <q-checkbox v-model="permissions.manageAnalytics" label="Управлять аналитикой" />
          <q-checkbox v-model="permissions.adminPanelAccess" label="Доступ к панели администратора" />
          <q-checkbox v-model="permissions.dictionariesAccess" label="Доступ к справочникам" />
        </div>
        <div class="permission-row">
          <q-checkbox v-model="permissions.issueRoles" label="Выдавать роли" />
          <q-checkbox v-model="permissions.createRoles" label="Создавать роли" />
          <q-checkbox v-model="permissions.deleteUsers" label="Удалять пользователей" />
        </div>
      </section>

      <!-- Кнопка сохранить -->
      <q-btn
        unelevated
        @click="savePermissions"
        style="background: #7700FF; color: white; margin-top: 20px;"
        class="save-btn"
      >
        Сохранить
      </q-btn>

      <!-- История -->
        <section class="bottom-section">
        <HistoryPanel />
        
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

import HeaderBar from 'src/components/HeaderBar.vue'
import HistoryPanel from 'src/components/HistoryPanel.vue'

// Список ролей
const roles = ref([
  { id: 1, name: 'Администратор' },
  { id: 2, name: 'Аналитик' },
  { id: 3, name: 'Пользователь' }
])

// Активная роль
const selectedRole = ref(roles.value[0]) // по умолчанию — Администратор

// Права для текущей роли (можно загружать с сервера)
const permissions = ref({
  manageAnalytics: true,
  adminPanelAccess: false,
  dictionariesAccess: true,
  issueRoles: true,
  createRoles: false,
  deleteUsers: false
})

// Методы
const selectRole = (role) => {
  selectedRole.value = role
  // Здесь можно загрузить права для выбранной роли с API
  console.log('Выбрана роль:', role.name)
}

const createNewRole = () => {
  alert('Функция "Создать новую роль" пока не реализована')
}

const savePermissions = () => {
  console.log('Права для', selectedRole.value.name, ':', permissions.value)
  alert(`Права для роли "${selectedRole.value.name}" сохранены`)
}

const router = useRouter()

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

.q-btn {
  margin: 5.5px;
}

.roles-header {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.role-btn {
  min-width: 180px;
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s;
}

.role-btn.active-role {
  border-color: #FF6B00 !important;
  color: #FF6B00 !important;
  background: #FFF4E6 !important;
}

.create-role-btn {
  min-width: 200px;
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s;
}

.permissions-section {
  margin-bottom: 20px;
}

.permission-row {
  display: flex;
  gap: 32px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.save-btn {
  width: fit-content;
}


</style>