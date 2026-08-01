<script setup>
import { Loader2 } from 'lucide-vue-next'
import BottomNav from './components/BottomNav.vue'
import AddItemDrawer from './components/AddItemDrawer.vue'
import ItemDetailDrawer from './components/ItemDetailDrawer.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import AccountButton from './components/AccountButton.vue'
import LoginScreen from './components/LoginScreen.vue'
import SetupScreen from './components/SetupScreen.vue'
import { useUI } from './composables/useUI'
import { useAuth } from './composables/useAuth'
import { isSupabaseConfigured } from './supabase/client'

const { openAddForm } = useUI()
const { user, authLoading } = useAuth()
</script>

<template>
  <div class="min-h-screen bg-background">
    <SetupScreen v-if="!isSupabaseConfigured" />

    <div v-else-if="authLoading" class="flex min-h-screen items-center justify-center">
      <Loader2 :size="28" class="animate-spin text-ink-muted" />
    </div>

    <LoginScreen v-else-if="!user" />

    <template v-else>
      <div
        class="fixed right-4 z-40 flex items-center gap-2 lg:right-8"
        style="top: max(env(safe-area-inset-top), 16px)"
      >
        <ThemeToggle />
        <AccountButton />
      </div>

      <router-view />
      <BottomNav @add="openAddForm" />
      <AddItemDrawer />
      <ItemDetailDrawer />
    </template>
  </div>
</template>
