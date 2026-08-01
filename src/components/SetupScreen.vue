<script setup>
import { Settings2 } from 'lucide-vue-next'
</script>

<template>
  <div class="flex min-h-screen items-center justify-center px-6 py-10">
    <div class="w-full max-w-md">
      <div
        class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-ink-soft ring-1 ring-line"
      >
        <Settings2 :size="26" />
      </div>

      <h1 class="text-center text-xl font-bold text-ink">Falta conectar Supabase</h1>
      <p class="mt-2 text-center text-sm leading-relaxed text-ink-soft">
        Son 3 pasos y no hace falta tarjeta de crédito.
      </p>

      <ol class="mt-6 space-y-3 text-sm text-ink-soft">
        <li class="rounded-2xl bg-surface p-4 ring-1 ring-line">
          <span class="font-semibold text-ink">1.</span> Creá un proyecto gratis en
          <span class="font-medium text-ink">supabase.com</span>
        </li>
        <li class="rounded-2xl bg-surface p-4 ring-1 ring-line">
          <span class="font-semibold text-ink">2.</span> Abrí el
          <span class="font-medium text-ink">SQL Editor</span> y ejecutá el contenido de
          <code class="rounded bg-surface-light px-1.5 py-0.5 text-xs">supabase/schema.sql</code>
        </li>
        <li class="rounded-2xl bg-surface p-4 ring-1 ring-line">
          <span class="font-semibold text-ink">3.</span> Copiá
          <code class="rounded bg-surface-light px-1.5 py-0.5 text-xs">.env.example</code> a
          <code class="rounded bg-surface-light px-1.5 py-0.5 text-xs">.env.local</code>, pegá la
          URL y la clave del proyecto, y reiniciá con
          <code class="rounded bg-surface-light px-1.5 py-0.5 text-xs">npm run dev</code>
        </li>
      </ol>

      <p class="mt-5 text-center text-xs leading-relaxed text-ink-muted">
        El login por email funciona apenas hagas esto.<br />
        El botón de Google necesita un paso extra en Google Cloud.
      </p>
    </div>
  </div>
</template>
