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
        <div class="welcome-title">Регистрация</div>

        <!-- Поле Почта -->
        <div class="input-wrapper">
          <div v-if="emailTouched && emailError" class="error-message">{{ emailError }}</div>
          <q-input
            v-model="email"
            outlined
            placeholder="Почта"
            dense
            :error="!!(emailTouched && emailError)"
            @focus="emailTouched = true"
            class="input-field"
          />
        </div>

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

        <!-- Поле Подтверждение пароля -->
        <div class="input-wrapper">
          <div v-if="confirmPasswordTouched && confirmPasswordError" class="error-message">{{ confirmPasswordError }}</div>
          <q-input
            v-model="confirmPassword"
            type="password"
            outlined
            placeholder="Подтверждение пароля"
            dense
            :error="!!(confirmPasswordTouched && confirmPasswordError)"
            @focus="confirmPasswordTouched = true"
            class="input-field"
          />
        </div>

        <!-- Чекбоксы -->
        <div class="checkboxes-row q-mt-md">
          <q-checkbox
            v-model="agreePrivacy"
            color="primary"
            label="Согласие с политикой конфиденциальности"
            @update:model-value="validateCheckboxes"
          />
          <q-checkbox
            v-model="agreePersonalData"
            color="primary"
            label="Согласие с политикой персональных данных"
            @update:model-value="validateCheckboxes"
          />
        </div>

        <!-- Кнопки -->
        <div class="buttons-row">
          <!-- Кнопка Регистрация -->
          <q-btn
            unelevated
            @click="handleRegister"
            style="background: #7700FF; color: white;"
            class="btn-register"
          >
            Регистрация <q-icon name="chevron_right" class="q-ml-xs" />
          </q-btn>

          <!-- Кнопка Войти -->
          <q-btn
            outline
            @click="handleLogin"
            style="border-color: #7700FF; color: #7700FF;"
            class="btn-login"
          >
            Войти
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

const handleRegister = () => {
  // Помечаем все поля как тронутые
  emailTouched.value = true
  loginTouched.value = true
  passwordTouched.value = true
  confirmPasswordTouched.value = true

  // Проверяем чекбоксы
  validateCheckboxes()

  // Если есть ошибки — выходим
  if (
    emailError.value ||
    loginError.value ||
    passwordError.value ||
    confirmPasswordError.value ||
    checkboxesError.value
  ) {
    return
  }

  console.log('Успешная регистрация!', {
    email: email.value,
    login: login.value,
    password: password.value,
    confirmPassword: confirmPassword.value,
    agreePrivacy: agreePrivacy.value,
    agreePersonalData: agreePersonalData.value
  })

}

const handleLogin = () => {
  router.push('/')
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
  margin-bottom: 0.75rem;
}

.error-message {
  color: #FF4F12;
  font-size: 0.75rem;
  margin-bottom: 0.25rem;
  min-height: 1.25rem;
}

.input-field {
  width: 100%;
}

.checkboxes-row {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

/* Стиль чекбоксов */
.q-checkbox__label {
  font-size: 0.875rem;
  color: #7700FF;
}

.buttons-row {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.btn-login,
.btn-register {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.q-field--error .q-field__control {
  border-color: #FF4F12 !important;
}

.q-field--with-bottom {
  padding-bottom: 0 !important;
}
</style>