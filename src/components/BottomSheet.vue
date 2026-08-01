<script setup>
defineProps({ open: Boolean })
const emit = defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-50" :class="open ? '' : 'pointer-events-none'">
      <Transition name="overlay-fade">
        <div
          v-if="open"
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="emit('close')"
        />
      </Transition>

      <div class="absolute inset-0 flex items-end justify-center sm:items-center sm:p-6">
        <Transition name="sheet-slide">
          <div
            v-if="open"
            class="relative w-full max-h-[88vh] overflow-y-auto rounded-t-3xl bg-surface px-5 pb-8 pt-3 safe-bottom sm:max-w-md sm:rounded-3xl sm:pb-6 sm:shadow-2xl sm:shadow-black/25"
          >
            <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-black/15 dark:bg-white/20 sm:hidden" />
            <slot />
          </div>
        </Transition>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: opacity 0.25s ease;
}
.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}

.sheet-slide-enter-active,
.sheet-slide-leave-active {
  transition:
    transform 0.3s cubic-bezier(0.32, 0.72, 0, 1),
    opacity 0.3s ease;
}
.sheet-slide-enter-from,
.sheet-slide-leave-to {
  transform: translateY(100%);
}

@media (min-width: 640px) {
  .sheet-slide-enter-from,
  .sheet-slide-leave-to {
    transform: scale(0.96);
    opacity: 0;
  }
}
</style>
