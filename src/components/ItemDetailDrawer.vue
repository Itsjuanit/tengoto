<script setup>
import { ref, watch } from 'vue'
import { Pencil, Trash2, MapPin } from 'lucide-vue-next'
import BottomSheet from './BottomSheet.vue'
import { useItems } from '../composables/useItems'
import { useUI } from '../composables/useUI'

const { deleteItem } = useItems()
const { isDetailOpen, activeItem, closeDetail, openEditForm } = useUI()

const confirmingDelete = ref(false)
const deleting = ref(false)

watch(isDetailOpen, (open) => {
  if (!open) confirmingDelete.value = false
})

function handleEdit() {
  if (activeItem.value) openEditForm(activeItem.value)
}

async function handleDelete() {
  if (!activeItem.value) return
  deleting.value = true
  try {
    await deleteItem(activeItem.value)
    confirmingDelete.value = false
    closeDetail()
  } catch (err) {
    console.error('Error al eliminar el objeto:', err)
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <BottomSheet :open="isDetailOpen" @close="closeDetail">
    <template v-if="activeItem">
      <div class="mb-4 aspect-square w-full overflow-hidden rounded-2xl bg-surface-light">
        <img
          v-if="activeItem.imageUrl"
          :src="activeItem.imageUrl"
          :alt="activeItem.name"
          class="h-full w-full object-cover"
        />
      </div>

      <h2 class="text-xl font-semibold text-ink">{{ activeItem.name }}</h2>
      <div class="mt-2 flex flex-wrap gap-2">
        <span class="rounded-full bg-violet/15 px-3 py-1 text-xs font-medium text-violet">
          {{ activeItem.category }}
        </span>
        <span class="flex items-center gap-1 rounded-full bg-surface-light px-3 py-1 text-xs font-medium text-ink-soft">
          <MapPin :size="12" /> {{ activeItem.location }}
        </span>
      </div>

      <p v-if="activeItem.description" class="mt-3 text-sm leading-relaxed text-ink-soft">
        {{ activeItem.description }}
      </p>

      <div class="mt-6 flex gap-3">
        <button
          type="button"
          class="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-surface-light py-3 text-sm font-semibold text-ink"
          @click="handleEdit"
        >
          <Pencil :size="16" /> Editar
        </button>
        <button
          v-if="!confirmingDelete"
          type="button"
          class="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-red-500/15 py-3 text-sm font-semibold text-red-400"
          @click="confirmingDelete = true"
        >
          <Trash2 :size="16" /> Eliminar
        </button>
        <button
          v-else
          type="button"
          :disabled="deleting"
          class="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-red-500 py-3 text-sm font-semibold text-white disabled:opacity-50"
          @click="handleDelete"
        >
          {{ deleting ? 'Eliminando...' : '¿Confirmar borrado?' }}
        </button>
      </div>
    </template>
  </BottomSheet>
</template>
