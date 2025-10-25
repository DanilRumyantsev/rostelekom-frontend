<!-- src/layouts/AuthLayout.vue -->
<template>
  <q-layout view="hHh lpR fFf">
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<style scoped>
.q-page-container {
    display: flex;
    justify-content: center;
    height: 100%;
    width: 100%;
}

</style>

<script setup>

</script>