<template>
  <div class="flex flex-col items-center justify-center rounded-2xl border border-stone-850 bg-stone-900/10 p-12 text-center" id="empty-state-card">
    <div class="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-800 bg-stone-950 text-stone-500 shadow-sm mb-4">
      <component :is="icon" class="h-5 w-5" />
    </div>
    <h3 class="text-sm font-semibold tracking-wide text-stone-200">{{ title }}</h3>
    <p class="mt-1.5 max-w-sm text-xs text-stone-400 leading-relaxed">{{ description }}</p>
    
    <button
      v-if="actionText && onAction"
      @click="onAction"
      class="mt-5 rounded-lg bg-stone-100 text-stone-950 px-4 py-2 text-xs font-semibold tracking-wide hover:bg-white active:scale-95 transition-all shadow cursor-pointer"
      id="btn-empty-state-action"
    >
      {{ actionText }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { defineProps, withDefaults } from 'vue';
import { HelpCircle } from 'lucide-vue-next';

withDefaults(defineProps<{
  icon?: any;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}>(), {
  icon: HelpCircle
});
</script>
