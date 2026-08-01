<script setup>
import { ImageOff } from 'lucide-vue-next'

defineProps({ item: { type: Object, required: true } })
const emit = defineEmits(['click'])
</script>

<template>
  <button
    type="button"
    class="group overflow-hidden rounded-2xl bg-surface text-left ring-1 ring-line transition-transform active:scale-[0.98]"
    @click="emit('click', item)"
  >
    <div class="relative aspect-square w-full overflow-hidden bg-surface-light">
      <img
        v-if="item.imageUrl"
        :src="item.imageUrl"
        :alt="item.name"
        class="h-full w-full object-cover"
      />
      <div v-else class="flex h-full w-full items-center justify-center text-ink-muted">
        <ImageOff :size="28" />
      </div>
      <span
        class="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur"
      >
        {{ item.location }}
      </span>
    </div>
    <div class="p-3">
      <p class="truncate text-sm font-semibold text-ink">{{ item.name }}</p>
      <p class="truncate text-xs text-ink-soft">{{ item.category }}</p>
    </div>
  </button>
</template>
