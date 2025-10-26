<template>
  <q-page class="flex flex-center">
    <q-card flat class="auth-card q-pa-lg" style="width: 100%; max-width: 630px;">
      <q-card-section horizontal class="q-gutter-x-lg">
        <!-- Логотип -->
        <div class="col-auto flex items-center">
          <img
            alt="Rostelecom logo"
            src="~assets/rt-logo-3.svg"
            style="width: 200px; height: 200px;"
          />
        </div>

        <!-- Форма -->
        <q-card-section class="col q-pt-none">
          <div class="text-h5 q-mb-md">Добро пожаловать!</div>

          <!-- Поле Логин -->
          <q-input
            v-model="login"
            outlined
            dense
            label="Логин"
            :error="!!(loginTouched && loginError)"
            :error-message="loginTouched ? loginError : ''"
            @focus="loginTouched = true"
            class="q-mb-md"
          />

          <!-- Поле Пароль -->
          <q-input
            v-model="password"
            type="password"
            outlined
            dense
            label="Пароль"
            :error="!!(passwordTouched && passwordError)"
            :error-message="passwordTouched ? passwordError : ''"
            @focus="passwordTouched = true"
            class="q-mb-md"
          />

          <!-- Кнопки -->
          <q-btn-group spread class="full-width">
            <q-btn
              unelevated
              :style="{ backgroundColor: '#7700FF' }"
              text-color="white"
              @click="handleLogin"
              class="q-px-lg"
            >
              Войти
              <q-icon name="chevron_right" class="q-ml-xs" />
            </q-btn>

            <q-btn
              outline
              :style="{
                borderColor: '#7700FF',
                color: '#7700FF'
              }"
              :class="{ 'text-rt-color': true }"
              @click="handleRegister"
              class="q-px-lg"
            >
              Регистрация
            </q-btn>
          </q-btn-group>
        </q-card-section>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'src/stores/auth'

const authStore = useAuthStore()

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

const handleLogin = async () => {
  console.log('🖱️ [UI] Клик по кнопке "Войти"')
  loginTouched.value = true
  passwordTouched.value = true

  if (loginError.value || passwordError.value) {
    console.warn('⚠️ [UI] Валидация не пройдена:', { loginError: loginError.value, passwordError: passwordError.value })
    return
  }

  console.log('📤 [UI] Отправляем логин/пароль:', { login: login.value, password: password.value })
  const result = await authStore.login(login.value, password.value)

  if (result.success) {
    console.log('✅ [UI] Авторизация успешна. Перенаправляем на /home')
    router.push('/home')
  } else {
    console.error('❌ [UI] Авторизация провалена:', result.message)
    // Можно показать уведомление
    // $q.notify({ color: 'negative', message: result.message })
  }
}

const handleRegister = () => {
  router.push('/registration')
}
</script>

<style scoped>
.auth-card {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
</style>