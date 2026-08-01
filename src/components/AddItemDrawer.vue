<script setup>
import { ref, watch, computed } from 'vue'
import { Camera, Loader2 } from 'lucide-vue-next'
import BottomSheet from './BottomSheet.vue'
import CategoryChips from './CategoryChips.vue'
import { CATEGORIES } from '../constants/categories'
import { useItems } from '../composables/useItems'
import { useUI } from '../composables/useUI'

const { addItem, updateItem } = useItems()
const { isFormOpen, formMode, activeItem, closeForm } = useUI()

const name = ref('')
const category = ref('')
const location = ref('')
const description = ref('')
const imageFile = ref(null)
const imagePreview = ref('')
const saving = ref(false)
const errorMessage = ref('')

const isEdit = computed(() => formMode.value === 'edit')

const canSave = computed(
  () => name.value.trim() && category.value && location.value.trim(),
)

watch(isFormOpen, (open) => {
  if (!open) return
  errorMessage.value = ''
  if (isEdit.value && activeItem.value) {
    name.value = activeItem.value.name || ''
    category.value = activeItem.value.category || ''
    location.value = activeItem.value.location || ''
    description.value = activeItem.value.description || ''
    imagePreview.value = activeItem.value.imageUrl || ''
    imageFile.value = null
  } else {
    resetForm()
  }
})

function resetForm() {
  name.value = ''
  category.value = ''
  location.value = ''
  description.value = ''
  imageFile.value = null
  imagePreview.value = ''
}

function onFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) return
  imageFile.value = file
  imagePreview.value = URL.createObjectURL(file)
}

async function handleSave() {
  if (!canSave.value || saving.value) return
  saving.value = true
  errorMessage.value = ''
  try {
    const payload = {
      name: name.value.trim(),
      category: category.value,
      location: location.value.trim(),
      description: description.value.trim(),
      imageFile: imageFile.value,
    }
    if (isEdit.value && activeItem.value) {
      await updateItem(activeItem.value.id, {
        ...payload,
        imagePath: activeItem.value.imagePath,
      })
    } else {
      await addItem(payload)
    }
    closeForm()
  } catch (err) {
    console.error('Error al guardar el objeto:', err)
    errorMessage.value = 'No se pudo guardar. Intentá de nuevo.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <BottomSheet :open="isFormOpen" @close="closeForm">
    <h2 class="mb-4 text-lg font-semibold text-ink">
      {{ isEdit ? 'Editar objeto' : 'Nuevo objeto' }}
    </h2>

    <label
      class="mx-auto mb-4 flex aspect-square w-full max-w-[220px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-surface-light ring-1 ring-line"
    >
      <img v-if="imagePreview" :src="imagePreview" class="h-full w-full object-cover" alt="Vista previa" />
      <div v-else class="flex flex-col items-center gap-2 text-ink-soft">
        <Camera :size="28" />
        <span class="text-xs">Tomar / elegir foto</span>
      </div>
      <input
        type="file"
        accept="image/*"
        capture="environment"
        class="hidden"
        @change="onFileChange"
      />
    </label>

    <div class="space-y-3">
      <div>
        <label class="mb-1 block text-xs font-medium text-ink-soft">Nombre</label>
        <input
          v-model="name"
          type="text"
          placeholder="MacBook Pro 16"
          class="w-full rounded-xl bg-surface-light px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-emerald"
        />
      </div>

      <div>
        <label class="mb-1 block text-xs font-medium text-ink-soft">Categoría</label>
        <CategoryChips v-model="category" :categories="CATEGORIES" :allow-all="false" />
      </div>

      <div>
        <label class="mb-1 block text-xs font-medium text-ink-soft">Ubicación</label>
        <input
          v-model="location"
          type="text"
          placeholder="Escritorio"
          class="w-full rounded-xl bg-surface-light px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-emerald"
        />
      </div>

      <div>
        <label class="mb-1 block text-xs font-medium text-ink-soft">Descripción (opcional)</label>
        <textarea
          v-model="description"
          rows="2"
          placeholder="Cargador Magsafe"
          class="w-full rounded-xl bg-surface-light px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-emerald"
        />
      </div>
    </div>

    <p v-if="errorMessage" class="mt-3 text-xs text-red-400">{{ errorMessage }}</p>

    <button
      type="button"
      :disabled="!canSave || saving"
      class="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald py-3.5 text-sm font-semibold text-white disabled:opacity-40"
      @click="handleSave"
    >
      <Loader2 v-if="saving" :size="18" class="animate-spin" />
      {{ saving ? 'Guardando...' : isEdit ? 'Guardar cambios' : 'Agregar objeto' }}
    </button>
  </BottomSheet>
</template>
