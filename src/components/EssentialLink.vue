<template>
  <q-item clickable tag="a" target="_blank" :href="props.link">
    <q-item-section v-if="props.icon" avatar>
      <q-icon :name="props.icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label>{{ props.title }}</q-item-label>
      <q-item-label caption>{{ props.caption }}</q-item-label>
    </q-item-section>

    <!-- исправлено: q-btn, не q-button -->
  </q-item>

  <q-btn @click="fetchData">123</q-btn>
</template>

<script setup>
import { defineProps } from 'vue'
import { axios } from 'src/boot/axios'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    default: '',
  },
  link: {
    type: String,
    default: '#',
  },
  icon: {
    type: String,
    default: '',
  },
})

const fetchData = async () => {
  try {
    const response = await axios.get('http://127.0.0.1:8000/api/main')
    console.log(response.data) // или response, если вам нужен весь объект
  } catch (error) {
    console.error('Ошибка запроса:', error)
  }
}
</script>
