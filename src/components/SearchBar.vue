<script setup>
import { Search } from 'lucide-vue-next'

defineProps({ modelValue: { type: String, default: '' } })
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="relative">
    <Search :size="18" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
    <input
      :value="modelValue"
      type="text"
      placeholder="Buscar objetos..."
      class="w-full rounded-2xl bg-surface py-3 pl-10 pr-4 text-sm text-ink ring-1 ring-line placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-emerald"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>
