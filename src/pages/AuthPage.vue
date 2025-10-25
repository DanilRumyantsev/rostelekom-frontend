<template>
  <div class="auth-container">
    <div class="auth-content">
      <div class="logo-wrapper">
        <img
          alt="Rostelecom logo"
          src="~assets/rt-logo-3.svg"
          class="logo"
        />
      </div>

      <div class="form-wrapper">
        <div class="welcome-title">Добро пожаловать!</div>

        <!-- Поле Логин -->
        <div class="input-wrapper">
          <div v-if="loginTouched && loginError" class="error-message">{{ loginError }}</div>
          <q-input
            v-model="login"
            outlined
            placeholder="Логин"
            dense
            :error="!!(loginTouched && loginError)"
            @focus="loginTouched = true"
            class="input-field"
          />
        </div>

        <!-- Поле Пароль -->
        <div class="input-wrapper">
          <div v-if="passwordTouched && passwordError" class="error-message">{{ passwordError }}</div>
          <q-input
            v-model="password"
            type="password"
            outlined
            placeholder="Пароль"
            dense
            :error="!!(passwordTouched && passwordError)"
            @focus="passwordTouched = true"
            class="input-field"
          />
        </div>

        <!-- Кнопка войти -->
        <div class="buttons-row">
          <q-btn
            unelevated
            @click="handleLogin"
            style="background: #7700FF; color: white;"
            class="btn-login"
          >
            Войти <q-icon name="chevron_right" class="q-ml-xs" />
          </q-btn>
          <!-- Кнопка Регистрация -->
          <q-btn
            outline
            style="border-color: #7700FF; color: #7700FF;"
            @click="handleRegister"
            class="btn-register"
          >
            Регистрация
          </q-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const login = ref('')
const password = ref('')
const loginTouched = ref(false)
const passwordTouched = ref(false)

const loginError = computed(() => {
  if (!login.value) return 'Логин обязателен'
  if (login.value.length < 4) return 'Логин должен содержать минимум 4 символа'
  return null
})

const passwordError = computed(() => {
  if (!password.value) return 'Пароль обязателен'
  if (password.value.length < 8) return 'Пароль должен содержать минимум 8 символов'
  return null
})

const handleLogin = () => {
  // При нажатии "Войти" помечаем поля как тронутые, чтобы показать ошибки
  loginTouched.value = true
  passwordTouched.value = true

  if (loginError.value || passwordError.value) {
    return
  }
  console.log('Успешный вход!', { login: login.value, password: password.value })
}

const handleRegister = () => {
  router.push('/registration')
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 630px;
}

.auth-content {
  display: flex;
  align-items: center;
  gap: 2rem;
  width: 630px;
  padding: 1.5rem;
}

.logo-wrapper { flex: 0 0 auto; }
.logo { width: 200px; height: 200px; display: block; }

.form-wrapper { flex: 1; }

.welcome-title {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 18px;
}

.input-wrapper {
  width: 100%;
}

.error-message {
  color: #FF4F12;
  font-size: 0.75rem;
}

.input-field {
  width: 100%;
}

.buttons-row {
  display: flex;
  gap: 0.5rem;
}

.btn-login,
.btn-register {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.q-field--error .q-field__control {
  border-color: #FF4F12 !important;
  padding: 0px;
}

.q-field--with-bottom {
  padding-bottom: 15px !important;
}

.q-field--error.q-field--with-bottom {
  padding-bottom: 15px !important;
}
</style>