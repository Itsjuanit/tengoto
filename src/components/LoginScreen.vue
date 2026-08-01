<script setup>
import { ref, computed } from 'vue'
import { Boxes, Mail, MailCheck, Loader2 } from 'lucide-vue-next'
import { useAuth } from '../composables/useAuth'

const { loginWithGoogle, loginWithEmail, authError, magicLinkSent } = useAuth()

const email = ref('')
const sending = ref(false)

const emailIsValid = computed(() => /.+@.+\..+/.test(email.value.trim()))

async function handleEmailLogin() {
  if (!emailIsValid.value || sending.value) return
  sending.value = true
  try {
    await loginWithEmail(email.value.trim())
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center px-6 py-10">
    <div class="w-full max-w-sm text-center">
      <div
        class="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald to-violet text-white shadow-lg shadow-emerald/30"
      >
        <Boxes :size="38" :stroke-width="1.8" />
      </div>

      <h1 class="text-3xl font-bold text-ink">Tengoto</h1>
      <p class="mt-2 text-sm leading-relaxed text-ink-soft">
        Tu inventario personal, privado.<br />
        Registrá qué tenés y dónde lo guardaste.
      </p>

      <template v-if="magicLinkSent">
        <div class="mt-8 rounded-2xl bg-surface p-6 ring-1 ring-line">
          <MailCheck :size="28" class="mx-auto mb-3 text-emerald" />
          <p class="text-sm font-semibold text-ink">Revisá tu email</p>
          <p class="mt-1 text-xs leading-relaxed text-ink-soft">
            Te mandamos un enlace a <span class="font-medium text-ink">{{ email }}</span
            >. Abrilo desde este mismo dispositivo para entrar.
          </p>
        </div>
      </template>

      <template v-else>
        <button
          type="button"
          class="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-surface py-3.5 text-sm font-semibold text-ink ring-1 ring-line transition-transform active:scale-[0.98]"
          @click="loginWithGoogle"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.82 6.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z"
            />
          </svg>
          Continuar con Google
        </button>

        <div class="my-5 flex items-center gap-3">
          <span class="h-px flex-1 bg-line" />
          <span class="text-xs text-ink-muted">o</span>
          <span class="h-px flex-1 bg-line" />
        </div>

        <form class="space-y-3" @submit.prevent="handleEmailLogin">
          <input
            v-model="email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="tu@email.com"
            class="w-full rounded-2xl bg-surface px-4 py-3.5 text-center text-sm text-ink ring-1 ring-line placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-emerald"
          />
          <button
            type="submit"
            :disabled="!emailIsValid || sending"
            class="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald py-3.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            <Loader2 v-if="sending" :size="18" class="animate-spin" />
            <Mail v-else :size="18" />
            {{ sending ? 'Enviando...' : 'Enviarme un enlace' }}
          </button>
        </form>
      </template>

      <p v-if="authError" class="mt-3 text-xs text-red-500">{{ authError }}</p>

      <p class="mt-6 text-xs leading-relaxed text-ink-muted">
        Solo vos podés ver los objetos que registres.
      </p>
    </div>
  </div>
</template>
