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
          <div class="text-h5 q-mb-md">Регистрация</div>

          <!-- Почта -->
          <q-input
            v-model="email"
            outlined
            dense
            label="Почта"
            :error="!!(emailTouched && emailError)"
            :error-message="emailTouched ? emailError : ''"
            @focus="emailTouched = true"
            class="q-mb-md"
          />

          <!-- Логин -->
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

          <!-- Пароль -->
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

          <!-- Подтверждение пароля -->
          <q-input
            v-model="confirmPassword"
            type="password"
            outlined
            dense
            label="Подтверждение пароля"
            :error="!!(confirmPasswordTouched && confirmPasswordError)"
            :error-message="confirmPasswordTouched ? confirmPasswordError : ''"
            @focus="confirmPasswordTouched = true"
            class="q-mb-md"
          />

          <!-- Чекбоксы -->
          <div class="q-mb-md">
            <q-checkbox
              v-model="agreePrivacy"
              label="Согласие с политикой конфиденциальности"
              @update:model-value="validateCheckboxes"
              class="q-mb-sm"
            />
            <q-checkbox
              v-model="agreePersonalData"
              label="Согласие с политикой персональных данных"
              @update:model-value="validateCheckboxes"
            />
            <div v-if="checkboxesError" class="text-negative text-caption q-mt-xs">
              {{ checkboxesError }}
            </div>
          </div>

          <!-- Кнопки -->
          <div class="row q-gutter-x-sm full-width">
            <q-btn
              unelevated
              class="col"
              :style="{ backgroundColor: '#7700FF' }"
              text-color="white"
              @click="handleRegister"
            >
              Регистрация
              <q-icon name="chevron_right" class="q-ml-xs" />
            </q-btn>

            <q-btn
              outline
              class="col"
              :style="{
                border: '1px solid #7700FF',
                color: '#7700FF'
              }"
              @click="handleLogin"
            >
              Войти
            </q-btn>
          </div>
        </q-card-section>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { axios } from 'src/boot/axios'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Данные формы
const email = ref('')
const login = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreePrivacy = ref(false)
const agreePersonalData = ref(false)

// Флаги "тронутости"
const emailTouched = ref(false)
const loginTouched = ref(false)
const passwordTouched = ref(false)
const confirmPasswordTouched = ref(false)

// Ошибки
const emailError = computed(() => {
  if (!email.value) return 'Почта обязательна'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return 'Неверный формат почты'
  return null
})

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

const confirmPasswordError = computed(() => {
  if (!confirmPassword.value) return 'Подтверждение пароля обязательно'
  if (confirmPassword.value !== password.value) return 'Пароли не совпадают'
  return null
})

// Ошибки чекбоксов
const checkboxesError = ref('')

const validateCheckboxes = () => {
  if (!agreePrivacy.value || !agreePersonalData.value) {
    checkboxesError.value = 'Необходимо согласиться с политиками'
  } else {
    checkboxesError.value = ''
  }
}

const handleRegister = async () => {
  emailTouched.value = true
  loginTouched.value = true
  passwordTouched.value = true
  confirmPasswordTouched.value = true
  validateCheckboxes()

  if (
    emailError.value ||
    loginError.value ||
    passwordError.value ||
    confirmPasswordError.value ||
    checkboxesError.value
  ) {
    return
  }

  try {
    await axios.get('/sanctum/csrf-cookie')
    await axios.post('/register', {
      email: email.value,
      login: login.value,
      password: password.value,
      password_confirmation: confirmPassword.value
    })
    console.log('Регистрация успешна!')
    router.push('/')
  } catch (error) {
    console.error('Ошибка регистрации:', error.response?.data)
  }
}

const handleLogin = () => {
  router.push('/')
}
</script>

<style scoped>
.auth-card {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
</style>