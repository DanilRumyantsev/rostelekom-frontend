<!-- src/components/AccountMenu.vue -->
<template>
  <q-btn
    flat
    round
    @click.stop="showMenu = true"
    class="account-avatar"
  >
    <q-avatar size="32px">
      <img :src="src/assets/profile-icon.svg" alt="Пользователь" />
    </q-avatar>
  </q-btn>

  <!-- Выпадающее меню -->
  <q-menu
    v-model="showMenu"
    anchor="bottom right"
    self="top right"
    :offset="[0, 8]"
    transition-show="scale"
    transition-hide="scale"
    class="account-menu"
    @hide="onHide"
  >
    <q-list style="min-width: 200px">
      <q-item>
        <q-item-section>Настройки профиля</q-item-section>
      </q-item>

      <q-item>
        <q-item-section>Панель администратора</q-item-section>
      </q-item>

      <q-item>
        <q-item-section>Сменить аккаунт</q-item-section>
      </q-item>

      <q-separator />

      <q-item>
        <q-item-section>Выход</q-item-section>
      </q-item>
    </q-list>
  </q-menu>
</template>

<script setup>

</script>

<style scoped>
.account-menu {
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  background: white;
}

.account-menu .q-item {
  padding: 12px 20px;
  font-size: 14px;
}

.account-menu .q-item:hover {
  background: #f5f5f5;
}

.account-menu .q-separator {
  margin: 8px 0;
}
</style>