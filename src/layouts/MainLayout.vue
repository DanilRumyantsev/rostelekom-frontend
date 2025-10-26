<!-- src/layouts/MainLayout.vue -->
<template>
  <q-layout view="lHh Lpr lFf">
    <q-header :style="{ backgroundColor: 'transparent' }">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          :style="{ color: 'black' }"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title :style="{ color: 'black' }">CSM</q-toolbar-title>

        <!-- Кнопка перехода в админку (только если нужно — можно убрать) -->
        <q-btn
          flat
          dense
          icon="admin_panel_settings"
          label="Админка"
          :style="{ color: 'black' }"
          @click="goToAdmin"
          class="q-mr-md"
        />

        <!-- Кнопка выхода -->
        <q-btn
          flat
          dense
          icon="logout"
          label="Выйти"
          :style="{ color: 'black' }"
          @click="handleLogout"
        />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header>
          <img src="~assets/rt-mini.svg" alt="Ростелеком" style="height: 40px;" />
        </q-item-label>

        <EssentialLink
          v-for="link in linksList"
          :key="link.tabName"
          v-bind="link"
          @select-tab="activeTab = $event"
        />

        <!-- Дополнительно: пункт "Админка" в меню (опционально) -->
        <q-separator class="q-my-sm" />

        <q-item clickable v-ripple @click="goToAdmin">
          <q-item-section avatar>
            <q-icon name="admin_panel_settings" />
          </q-item-section>
          <q-item-section>Админка</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <component :is="currentComponent" />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'src/stores/auth'
import EssentialLink from 'components/EssentialLink.vue'
import BeginPage from 'src/components/Tabs/BeginPage.vue'
import ListProjects from 'src/components/Tabs/ListProjects.vue'

const router = useRouter()
const authStore = useAuthStore()

const leftDrawerOpen = ref(false)
const activeTab = ref('home')

const linksList = [
  {
    title: 'Стартовая страница',
    icon: 'house',
    tabName: 'home'
  },
  {
    title: 'Реестр проектов',
    icon: 'list',
    tabName: 'projects'
  }
]

const componentMap = {
  home: BeginPage,
  projects: ListProjects
}

const currentComponent = computed(() => {
  return componentMap[activeTab.value] || BeginPage
})

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function goToAdmin() {
  router.push('/adminPanel')
}

async function handleLogout() {
  await authStore.logout()
  router.push('/')
}
</script>