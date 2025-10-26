<!-- src/components/StatCard.vue -->
<template>
  <div class="stats-grid">
    <q-card
      v-for="card in cards"
      :key="card.id"
      class="stat-card"
      @mouseover="hoveredCard = card.id"
      @mouseleave="hoveredCard = null"
      @click="handleEdit()"
    >
      <q-card-section class="q-pa-sm">
        <div class="card-header">
          <div class="card-value">{{ card.value }}</div>
          <q-btn
            flat
            dense
            icon="edit"
            size="sm"
            :class="{ 'show-edit': hoveredCard === card.id }"
            class="edit-btn"
          />
        </div>
        <div class="card-label">{{ card.label }}</div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import { useRouter } from 'vue-router'
const router = useRouter()

const hoveredCard = ref(null)

const cards = ref([
  { id: 1, value: 13, label: 'Справочник проектов' },
  { id: 2, value: 4, label: 'Справочник услуг' },
  { id: 3, value: 7, label: 'Справочник сегментов' },
  { id: 4, value: 11, label: 'Справочник этапов' },
  { id: 5, value: 5, label: 'Справочник платежей' },
  { id: 6, value: 3, label: 'Справочник статусов' }
])

const handleEdit = () => {
    router.push('/directoryCard')
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.stat-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.card-value {
  font-size: 32px;
  font-weight: bold;
  color: #333;
}

.card-label {
  font-size: 14px;
  color: #666;
  line-height: 1.4;
}

.edit-btn {
  opacity: 0;
  transition: opacity 0.2s;
  color: #999;
}

.show-edit {
  opacity: 1 !important;
}

.edit-btn:hover {
  color: #6f42c1;
}
</style>