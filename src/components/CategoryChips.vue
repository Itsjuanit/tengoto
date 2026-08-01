<script setup>
defineProps({
  categories: { type: Array, required: true },
  modelValue: { type: String, default: '' },
  allowAll: { type: Boolean, default: true },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex gap-2 overflow-x-auto pb-1">
    <button
      v-if="allowAll"
      type="button"
      class="shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors"
      :class="!modelValue ? 'bg-emerald text-white' : 'bg-surface text-ink-soft ring-1 ring-line'"
      @click="$emit('update:modelValue', '')"
    >
      Todas
    </button>
    <button
      v-for="cat in categories"
      :key="cat"
      type="button"
      class="shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors"
      :class="modelValue === cat ? 'bg-emerald text-white' : 'bg-surface text-ink-soft ring-1 ring-line'"
      @click="$emit('update:modelValue', cat)"
    >
      {{ cat }}
    </button>
  </div>
</template>
