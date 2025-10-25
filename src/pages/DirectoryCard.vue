
<template>
  <div class="services-directory">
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
      <!-- Заголовок справочника -->
      <section class="directory-header">
        <h2>4 <span>Справочник услуг</span></h2>
      </section>

      <!-- Список услуг -->
      <section class="services-list">
        <div v-for="service in services" :key="service.id" class="service-item">
          <span class="service-id">ID {{ service.id }}</span>
          <span class="service-name">{{ service.name }}</span>
          <button class="edit-btn" @click="editService(service)">
            <q-icon name="edit" size="16px" />
          </button>
        </div>
      </section>

      <!-- Кнопки управления -->
      <div class="actions">
        <q-btn
          unelevated
          @click="addNewService"
          style="background: #7700FF; color: white; margin-right: 12px;"
        >
          Добавить
        </q-btn>
        <q-btn
          outline
          @click="closeForm"
          style="border-color: #7700FF; color: #7700FF;"
        >
          Закрыть
        </q-btn>
      </div>

      <!-- Форма редактирования/добавления -->
      <section v-if="isEditing" class="edit-form">
        <h3>{{ editingService ? 'Редактирование услуги' : 'Добавление новой услуги' }}</h3>

        <div class="form-row">
          <div class="form-field">
            <label>ID</label>
            <q-input
              v-model="editingService.id"
              outlined
              dense
              readonly
              :disable="!!editingService"
            />
          </div>
          <div class="form-field">
            <label>ИНН</label>
            <q-input
              v-model="editingService.inn"
              outlined
              dense
              placeholder="6666666666"
            />
          </div>
          <div class="form-field full-width">
            <label>Описание</label>
            <q-input
              v-model="editingService.description"
              outlined
              dense
              type="textarea"
              rows="3"
              placeholder="некое описание"
            />
          </div>
        </div>

        <div class="form-actions">
          <q-btn
            unelevated
            @click="saveService"
            style="background: #7700FF; color: white; margin-right: 12px;"
          >
            Сохранить
          </q-btn>
          <q-btn
            outline
            @click="closeForm"
            style="border-color: #7700FF; color: #7700FF;"
          >
            Закрыть
          </q-btn>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { QInput, QIcon, QBtn } from 'quasar'

// Список услуг
const services = ref([
  { id: 1, name: 'Проведение интернета' },
  { id: 2, name: 'Фикс багов' },
  { id: 3, name: 'Системное администрирование' },
  { id: 4, name: 'Системное администрирование' }, // дубль для демонстрации
])

// Редактирование
const isEditing = ref(false)
const editingService = ref(null)

// Открыть форму добавления
const addNewService = () => {
  editingService.value = { id: services.value.length + 1 }
  isEditing.value = true
}

// Открыть форму редактирования
const editService = (service) => {
  editingService.value = { ...service }
  isEditing.value = true
}

// Сохранить изменения
const saveService = () => {
  if (!editingService.value) return

  const index = services.value.findIndex(s => s.id === editingService.value.id)
  if (index !== -1) {
    services.value[index] = { ...editingService.value }
  } else {
    services.value.push({ ...editingService.value })
  }

  closeForm()
}

// Закрыть форму
const closeForm = () => {
  isEditing.value = false
  editingService.value = null
}
</script>

<style scoped>
.services-directory {
  display: flex;
  height: 100vh;
  background-color: #fff;
}

.sidebar {
  width: 240px;
  background: #fff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  padding: 20px 0;
  height: 100vh;
}

.logo {
  display: flex;
  align-items: center;
  padding: 0 20px 20px;
  font-weight: bold;
  font-size: 18px;
  color: #333;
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

.menu li a:hover,
.menu li a.active {
  background: #6f42c1;
  color: white;
}

.menu li a span {
  margin-right: 8px;
}

.logout-btn {
  margin: 20px;
  padding: 12px 16px;
  border: 2px solid #6f42c1;
  background: transparent;
  color: #6f42c1;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.logout-btn:hover {
  background: #6f42c1;
  color: white;
}

.logout-btn span {
  margin-right: 8px;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f9fafb;
}

.directory-header {
  margin-bottom: 20px;
}

.directory-header h2 {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  display: flex;
  align-items: center;
}

.directory-header h2 span {
  font-size: 18px;
  font-weight: normal;
  margin-left: 12px;
  color: #666;
}

.services-list {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
  max-height: 300px;
  overflow-y: auto;
}

.service-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #f3f4f6;
  justify-content: space-between;
}

.service-item:last-child {
  border-bottom: none;
}

.service-id {
  font-weight: bold;
  color: #333;
  min-width: 60px;
}

.service-name {
  flex: 1;
  margin: 0 16px;
  color: #333;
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

.actions {
  display: flex;
  margin-bottom: 20px;
}

.edit-form {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
}

.edit-form h3 {
  margin-top: 0;
  margin-bottom: 16px;
  color: #333;
  font-size: 18px;
}

.form-row {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.form-field {
  flex: 1;
  min-width: 200px;
}

.form-field.full-width {
  flex: 1 1 100%;
}

.form-field label {
  display: block;
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}

.form-actions {
  display: flex;
  margin-top: 20px;
}
</style>