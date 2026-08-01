<script setup>
import { computed, ref } from 'vue'
import { PackageOpen } from 'lucide-vue-next'
import SearchBar from '../components/SearchBar.vue'
import CategoryChips from '../components/CategoryChips.vue'
import ItemCard from '../components/ItemCard.vue'
import { CATEGORIES } from '../constants/categories'
import { useItems } from '../composables/useItems'
import { useUI } from '../composables/useUI'

const { items, loading } = useItems()
const { openDetail } = useUI()

const search = ref('')
const activeCategory = ref('')

const filteredItems = computed(() => {
  const term = search.value.trim().toLowerCase()
  return items.value.filter((item) => {
    const matchesCategory = !activeCategory.value || item.category === activeCategory.value
    const matchesTerm =
      !term ||
      item.name?.toLowerCase().includes(term) ||
      item.description?.toLowerCase().includes(term)
    return matchesCategory && matchesTerm
  })
})
</script>

<template>
  <div class="mx-auto w-full max-w-lg px-4 pb-32 pt-6 safe-top sm:max-w-2xl sm:px-6 lg:max-w-5xl lg:pt-10 xl:max-w-6xl">
    <h1 class="mb-4 text-2xl font-bold text-ink lg:mb-6 lg:text-3xl">Mi Inventario</h1>

    <div class="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
      <SearchBar v-model="search" class="lg:w-80 lg:shrink-0" />
      <CategoryChips v-model="activeCategory" :categories="CATEGORIES" class="lg:flex-1" />
    </div>

    <div v-if="loading" class="py-16 text-center text-sm text-ink-muted">Cargando...</div>

    <div
      v-else-if="filteredItems.length === 0"
      class="flex flex-col items-center gap-3 py-16 text-center text-ink-muted"
    >
      <PackageOpen :size="40" />
      <p class="text-sm">
        Todavía no registraste objetos.<br />
        Tocá el botón de la cámara para agregar el primero.
      </p>
    </div>

    <div
      v-else
      class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
    >
      <ItemCard v-for="item in filteredItems" :key="item.id" :item="item" @click="openDetail" />
    </div>
  </div>
</template>
