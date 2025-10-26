<!-- src/components/EssentialLink.vue -->
<template>
  <q-item clickable v-ripple @click="handleClick">
    <q-item-section v-if="props.icon" avatar>
      <q-icon :name="props.icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label>{{ props.title }}</q-item-label>
      <q-item-label caption>{{ props.caption }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  icon: { type: String, default: '' },
  tabName: { type: String, required: true }
})

const emit = defineEmits(['select-tab'])

const handleClick = () => {
  emit('select-tab', props.tabName)
}
</script>