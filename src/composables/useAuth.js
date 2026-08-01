import { ref, computed } from 'vue'
import { supabase, isSupabaseConfigured } from '../supabase/client'

const session = ref(null)
const authLoading = ref(isSupabaseConfigured)
const authError = ref('')
const magicLinkSent = ref(false)

const user = computed(() => session.value?.user ?? null)

const profile = computed(() => {
  const meta = user.value?.user_metadata ?? {}
  return {
    name: meta.full_name || meta.name || user.value?.email || '',
    email: user.value?.email || '',
    avatar: meta.avatar_url || meta.picture || '',
  }
})

if (isSupabaseConfigured) {
  supabase.auth.getSession().then(({ data }) => {
    session.value = data.session
    authLoading.value = false
  })

  supabase.auth.onAuthStateChange((_event, newSession) => {
    session.value = newSession
    authLoading.value = false
  })
}

async function loginWithGoogle() {
  authError.value = ''
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin },
  })
  if (error) {
    console.error('Error al iniciar sesión con Google:', error)
    authError.value = 'No se pudo iniciar sesión con Google.'
  }
}

async function loginWithEmail(email) {
  authError.value = ''
  magicLinkSent.value = false
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.origin },
  })
  if (error) {
    console.error('Error al enviar el magic link:', error)
    authError.value = 'No se pudo enviar el enlace. Revisá el email e intentá de nuevo.'
    return
  }
  magicLinkSent.value = true
}

async function logout() {
  await supabase.auth.signOut()
}

export function useAuth() {
  return {
    user,
    profile,
    authLoading,
    authError,
    magicLinkSent,
    loginWithGoogle,
    loginWithEmail,
    logout,
  }
}
