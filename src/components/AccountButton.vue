<script setup>
import { ref } from 'vue'
import { LogOut } from 'lucide-vue-next'
import { useAuth } from '../composables/useAuth'

const { profile, logout } = useAuth()
const open = ref(false)
</script>

<template>
  <div class="relative">
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-surface text-xs font-semibold text-ink-soft shadow-md shadow-black/10 ring-1 ring-line dark:shadow-black/30"
      aria-label="Cuenta"
      @click="open = !open"
    >
      <img
        v-if="profile.avatar"
        :src="profile.avatar"
        :alt="profile.name || 'Cuenta'"
        referrerpolicy="no-referrer"
        class="h-full w-full object-cover"
      />
      <span v-else>{{ (profile.name || '?').charAt(0).toUpperCase() }}</span>
    </button>

    <Transition name="menu-fade">
      <div
        v-if="open"
        class="absolute right-0 top-12 w-56 overflow-hidden rounded-2xl bg-surface shadow-xl shadow-black/10 ring-1 ring-line dark:shadow-black/40"
      >
        <div class="border-b border-line px-4 py-3">
          <p class="truncate text-sm font-semibold text-ink">{{ profile.name }}</p>
          <p class="truncate text-xs text-ink-muted">{{ profile.email }}</p>
        </div>
        <button
          type="button"
          class="flex w-full items-center gap-2 px-4 py-3 text-sm font-medium text-red-500"
          @click="logout"
        >
          <LogOut :size="16" /> Cerrar sesión
        </button>
      </div>
    </Transition>

    <div v-if="open" class="fixed inset-0 -z-10" @click="open = false" />
  </div>
</template>

<style scoped>
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
