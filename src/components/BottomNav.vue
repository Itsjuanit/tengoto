<script setup>
import { Home, Plus, LayoutGrid } from 'lucide-vue-next'
import { useRoute } from 'vue-router'

const emit = defineEmits(['add'])
const route = useRoute()
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-40 flex justify-center px-6"
    style="padding-bottom: max(env(safe-area-inset-bottom), 16px)"
  >
    <div
      class="flex items-center gap-3 rounded-3xl border border-line bg-surface/80 px-6 py-3 shadow-2xl shadow-black/10 backdrop-blur-xl dark:shadow-black/40"
    >
      <router-link
        to="/"
        class="flex flex-col items-center gap-1 rounded-xl px-3 py-1 transition-colors"
        :class="route.path === '/' ? 'text-emerald' : 'text-ink-muted'"
      >
        <Home :size="22" :stroke-width="2" />
        <span class="text-[10px] font-medium">Inicio</span>
      </router-link>

      <button
        type="button"
        class="-mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald to-violet text-white shadow-lg shadow-emerald/30 transition-transform active:scale-95"
        @click="emit('add')"
      >
        <Plus :size="26" :stroke-width="2.5" />
      </button>

      <router-link
        to="/categorias"
        class="flex flex-col items-center gap-1 rounded-xl px-3 py-1 transition-colors"
        :class="route.path === '/categorias' ? 'text-emerald' : 'text-ink-muted'"
      >
        <LayoutGrid :size="22" :stroke-width="2" />
        <span class="text-[10px] font-medium">Categorías</span>
      </router-link>
    </div>
  </nav>
</template>
