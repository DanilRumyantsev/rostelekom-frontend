<template>
  <q-page padding>
    <!-- Заголовок -->
    <h2 class="text-h5 q-mb-lg">Стартовая страница</h2>

    <!-- Сводка: проекты и выручка -->
    <div class="summary-cards row q-col-gutter-md q-mb-xl">
      <q-card flat bordered class="col-12 col-md-6">
        <q-card-section>
          <div class="text-subtitle1">Всего проектов</div>
          <div class="text-h4 text-primary">{{ totalProjects }}</div>
        </q-card-section>
      </q-card>

      <q-card flat bordered class="col-12 col-md-6">
        <q-card-section>
          <div class="text-subtitle1">Общая выручка</div>
          <div class="text-h4 text-green">{{ totalRevenue }} ₽</div>
        </q-card-section>
      </q-card>
    </div>

    <!-- Услуги -->
    <div class="q-mb-xl">
      <h3 class="text-h6 q-mb-md">Услуги</h3>
      <div v-for="service in services" :key="service.id" class="q-mb-sm">
        <q-item
          clickable
          dense
          class="bg-grey-2 rounded-borders"
        >
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ service.service_name }}</q-item-label>
            <q-item-label caption>Использована в {{ service.project_count }} карточках</q-item-label>
          </q-item-section>
        </q-item>
      </div>
    </div>

    <!-- Карточки проектов -->
    <div>
      <h3 class="text-h6 q-mb-md">Карточки проектов</h3>
      <div v-if="projects.length === 0" class="text-grey-7">Нет проектов</div>
      <q-list separator>
        <q-item
          v-for="project in projects"
          :key="project.id"
          clickable
          v-ripple
          class="project-card q-py-md"
          @click="handleProjectClick(project)"
        >
          <q-item-section>
            <q-item-label class="text-h6">{{ project.project_name }}</q-item-label>
            <q-item-label caption class="row items-center q-gutter-xs">
              <q-icon name="assignment" size="14px" />
              Этап: {{ project.stage }}
            </q-item-label>
            <q-item-label caption class="row items-center q-gutter-xs">
              <q-icon name="person" size="14px" />
              Менеджер: {{ project.manager }}
            </q-item-label>
            <q-item-label caption class="row items-center q-gutter-xs">
              <q-icon name="build" size="14px" />
              Услуга: {{ project.service }}
            </q-item-label>
          </q-item-section>

          <q-item-section side top>
            <q-item-label caption class="text-right">
              Среднее время на этапе:<br />
              <strong>{{ project.avgStageTime }} дн.</strong>
            </q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { axios } from 'src/boot/axios'

// Вызываем при монтировании
onMounted(() => {
  loadStats(),
  loadServices(),
  loadProjects()
})

const totalProjects = ref()
const totalRevenue = ref()

// Загрузка статистики
const loadStats = async () => {
  try {
    const response = await axios.get('/project-stats')
    totalProjects.value = response.data.total_projects
    totalRevenue.value = response.data.total_revenue
  } catch (error) {
    console.error('Ошибка при загрузке статистики:', error)
  }
}

const services = ref([])

const loadServices = async () => {
  try {
    const response = await axios.get('/service-usage')
    services.value = response.data
  } catch (err) {
    console.error(err)
  }
}

const projects = ref([])

const loadProjects = async () => {
  try {
    const response = await axios.get('/main-controller')

    projects.value = response.data
  } catch (err) {
    console.error(err)
  }
}

// Обработка клика по карточке проекта
const handleProjectClick = (project) => {
  // Например, переход на страницу деталей
  console.log('Открыть проект:', project.id)
  // router.push(`/project/${project.id}`)
}
</script>

<style scoped>
.project-card {
  border-radius: 8px;
  background: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  transition: box-shadow 0.2s;
}
.project-card:hover {
  box-shadow: 0 2px 6px rgba(0,0,0,0.12);
}
</style>