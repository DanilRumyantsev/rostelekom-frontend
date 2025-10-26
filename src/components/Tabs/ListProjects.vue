<template>
  <q-page padding>
    <h2 class="text-h5 q-mb-lg">Реестр проектов</h2>

    <q-table
      flat
      bordered
      :rows="projects"
      :columns="columns"
      row-key="id"
      hide-pagination
      :rows-per-page-options="[0]"
      :loading="loading"
      no-data-label="Нет проектов"
    >
      <template v-slot:body="props">
        <q-tr
          :props="props"
          clickable
          v-ripple
          @click="openDetailModal(props.row)"
          class="cursor-pointer"
        >
          <q-td v-for="col in props.cols" :key="col.name" :props="props">
            <div v-if="col.name === 'status'" class="status-badge" :class="getStatusClass(col.value)">
              {{ getStatusLabel(col.value) }}
            </div>
            <div v-else-if="col.name === 'actions'" class="q-pa-sm">
              <q-btn
                flat
                dense
                icon="edit"
                color="primary"
                size="sm"
                @click.stop="openEditModal(props.row)"
                class="q-mr-xs"
              />
              <q-btn
                flat
                dense
                icon="delete"
                color="negative"
                size="sm"
                @click.stop="confirmDelete(props.row)"
              />
            </div>
            <span v-else>{{ col.value }}</span>
          </q-td>
        </q-tr>
      </template>
    </q-table>

    <!-- Модальное окно: Детали проекта -->
    <q-dialog v-model="detailModal" persistent>
      <q-card style="min-width: 500px;">
        <q-card-section class="row items-center q-pb-md">
          <div class="text-h6">Карточка проекта</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section v-if="selectedProject">
          <div class="q-mb-sm"><strong>Название:</strong> {{ selectedProject.name }}</div>
          <div class="q-mb-sm"><strong>Менеджер:</strong> {{ selectedProject.manager }}</div>
          <div class="q-mb-sm"><strong>Этап:</strong> {{ selectedProject.stage }}</div>
          <div class="q-mb-sm"><strong>Статус:</strong>
            <span class="status-badge" :class="getStatusClass(selectedProject.status)">
              {{ getStatusLabel(selectedProject.status) }}
            </span>
          </div>
          <div class="q-mb-sm"><strong>Выручка:</strong> {{ selectedProject.revenue }} ₽</div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Закрыть" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Модальное окно: Редактирование -->
    <q-dialog v-model="editModal" persistent>
      <q-card style="min-width: 500px;">
        <q-card-section class="row items-center q-pb-md">
          <div class="text-h6">Редактировать проект</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section v-if="editingProject">
          <q-input
            v-model="editingProject.name"
            label="Название"
            dense
            class="q-mb-md"
          />
          <q-input
            v-model="editingProject.manager"
            label="Менеджер"
            dense
            class="q-mb-md"
          />
          <q-select
            v-model="editingProject.stage"
            :options="stageOptions"
            label="Этап"
            dense
            class="q-mb-md"
          />
          <q-select
            v-model="editingProject.status"
            :options="statusOptions"
            label="Статус"
            dense
            class="q-mb-md"
          />
          <q-input
            v-model.number="editingProject.revenue"
            label="Выручка (₽)"
            type="number"
            dense
            class="q-mb-md"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Отмена" v-close-popup />
          <q-btn
            unelevated
            color="primary"
            label="Сохранить"
            @click="saveProject"
            v-close-popup
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

// === МОК-ДАННЫЕ ===
const projects = ref([
  {
    id: 1,
    name: 'Цифровизация офиса',
    manager: 'Иван Петров',
    stage: 'Анализ',
    status: 'new',
    revenue: 500000
  },
  {
    id: 2,
    name: 'Миграция в облако',
    manager: 'Анна Сидорова',
    stage: 'Реализация',
    status: 'completed',
    revenue: 1200000
  },
  {
    id: 3,
    name: 'Обучение персонала',
    manager: 'Дмитрий Козлов',
    stage: 'Планирование',
    status: 'withdrawn',
    revenue: 80000
  }
])

const loading = ref(false)

// Состояния модалок
const detailModal = ref(false)
const editModal = ref(false)
const selectedProject = ref(null)
const editingProject = ref(null)

// Опции для селектов
const stageOptions = ['Планирование', 'Анализ', 'Реализация', 'Тестирование', 'Завершён']
const statusOptions = [
  { label: 'Новый', value: 'new' },
  { label: 'Снят', value: 'withdrawn' },
  { label: 'Завершён', value: 'completed' }
]

// Колонки таблицы
const columns = [
  { name: 'name', label: 'Название проекта', field: 'name', align: 'left' },
  { name: 'manager', label: 'Менеджер', field: 'manager', align: 'left' },
  { name: 'stage', label: 'Этап', field: 'stage', align: 'left' },
  { name: 'status', label: 'Статус', field: 'status', align: 'left' },
  { name: 'revenue', label: 'Выручка', field: 'revenue', align: 'right', format: val => `${val} ₽` },
  { name: 'actions', label: 'Действия', field: 'actions', align: 'center' }
]

// Открыть детали
const openDetailModal = (project) => {
  selectedProject.value = { ...project }
  detailModal.value = true
}

// Открыть редактирование
const openEditModal = (project) => {
  editingProject.value = { ...project }
  editModal.value = true
}

// Сохранить изменения
const saveProject = () => {
  const index = projects.value.findIndex(p => p.id === editingProject.value.id)
  if (index !== -1) {
    projects.value[index] = { ...editingProject.value }
    $q.notify({ color: 'positive', message: 'Проект обновлён' })
  }
}

// Подтверждение удаления
const confirmDelete = (project) => {
  $q.dialog({
    title: 'Подтверждение',
    message: `Удалить проект "${project.name}"?`,
    cancel: true,
    persistent: true
  }).onOk(() => {
    projects.value = projects.value.filter(p => p.id !== project.id)
    $q.notify({ color: 'negative', message: 'Проект удалён' })
  })
}

// Вспомогательные функции для статусов
const getStatusLabel = (value) => {
  const map = { new: 'Новый', withdrawn: 'Снят', completed: 'Завершён' }
  return map[value] || value
}

const getStatusClass = (value) => {
  return {
    'status-new': value === 'new',
    'status-withdrawn': value === 'withdrawn',
    'status-completed': value === 'completed'
  }
}
</script>

<style scoped>
.status-badge {
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.85em;
  font-weight: 500;
}

.status-new {
  background: #e3f2fd;
  color: #1976d2;
}

.status-withdrawn {
  background: #ffebee;
  color: #c62828;
}

.status-completed {
  background: #e8f5e9;
  color: #2e7d32;
}
</style>