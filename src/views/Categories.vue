<script setup>
import { computed } from 'vue'
import ItemCard from '../components/ItemCard.vue'
import { useItems } from '../composables/useItems'
import { useUI } from '../composables/useUI'

const { items, loading } = useItems()
const { openDetail } = useUI()

const grouped = computed(() => {
  const map = {}
  for (const item of items.value) {
    const key = item.category || 'Sin categoría'
    if (!map[key]) map[key] = []
    map[key].push(item)
  }
  return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]))
})
</script>

<template>
  <div class="mx-auto w-full max-w-lg px-4 pb-32 pt-6 safe-top sm:max-w-2xl sm:px-6 lg:max-w-5xl lg:pt-10 xl:max-w-6xl">
    <h1 class="mb-5 text-2xl font-bold text-ink lg:mb-7 lg:text-3xl">Categorías</h1>

    <div v-if="loading" class="py-16 text-center text-sm text-ink-muted">Cargando...</div>
    <div v-else-if="grouped.length === 0" class="py-16 text-center text-sm text-ink-muted">
      No hay objetos registrados todavía.
    </div>

    <section v-for="[category, catItems] in grouped" :key="category" class="mb-6">
      <h2 class="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-soft">
        {{ category }}
        <span class="rounded-full bg-surface px-2 py-0.5 text-xs text-ink-muted ring-1 ring-line">{{ catItems.length }}</span>
      </h2>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        <ItemCard v-for="item in catItems" :key="item.id" :item="item" @click="openDetail" />
      </div>
    </section>
  </div>
</template>
