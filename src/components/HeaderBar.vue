<template>
  <header class="header">
    <div class="header-left">
      
    </div>
    <div
      class="header-right"
      @click.stop="showAccountMenu = true">
       <!-- АВАТАР + ПОПАП МЕНЮ -->
      <q-btn
        flat
        round
        class="account-avatar"
      >
        <q-avatar size="32px">
          <img src="~assets/profile-icon.svg" alt="Пользователь" />
        </q-avatar>
      </q-btn>

    <!-- ВЫПАДАЮЩЕЕ МЕНЮ -->
      <q-menu
        v-model="showAccountMenu"
        anchor="bottom right"
        self="top right"
        :offset="[0, 8]"
        transition-show="scale"
        transition-hide="scale"
        class="account-menu"
        @hide="showAccountMenu = false"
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

    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const showAccountMenu = ref(false)
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 20px;
}
 
.header-right {
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #666;
  margin-left: 12px;
  padding: 8px;
  border-radius: 4px;
  transition: background 0.2s;
}

.img-notification {
  margin: 5.5px;
}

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