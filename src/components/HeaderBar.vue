<template>
  <header class="header">
    <div class="header-left">
      
    </div>
    <div class="header-right">
      <img src="~assets/notification.svg" alt="Уведомления" class="img"/>
      <img src="~assets/profile-icon.svg" alt="Пользователь" />

    </div>
  </header>
</template>

<script setup>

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

.img {
  width: 32px;
  height: 32px; 
  margin: 5.5px;
}
</style>