<template>
  <header class="sticky top-0 z-40 w-full border-b border-[#E5E1DA] bg-white/80 backdrop-blur-md text-[#1A1A1A]">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      
      <!-- Brand Logo - Serifs and Luxury spacing -->
      <div 
        @click="emitSetView('landing')" 
        class="flex cursor-pointer items-center space-x-3.5 transition-opacity hover:opacity-95"
        id="nav-logo"
      >
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shadow-md">
          <span class="font-serif italic text-base font-bold">f</span>
        </div>
        <div>
          <span class="font-serif text-2xl font-black italic tracking-tighter uppercase text-[#1A1A1A]">
            FitMirror <span class="text-xs font-sans tracking-wide uppercase font-normal text-[#9D9689] bg-[#F2F0EC] px-1.5 py-0.5 rounded ml-1">Lite</span>
          </span>
          <span class="block text-[9px] tracking-[0.25em] text-[#9D9689] uppercase font-serif mt-0.5">
            AI-Powered Couture
          </span>
        </div>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center space-x-1" id="nav-desktop-links">
        <template v-for="item in navItems" :key="item.id">
          <button
            v-if="!(item.authRequired && !user) && !(item.id === 'landing' && user)"
            @click="emitSetView(item.id)"
            :class="[
              'flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all',
              currentView === item.id
                ? 'bg-black text-white border border-black shadow-sm'
                : 'text-[#9D9689] hover:text-black hover:bg-[#F2F0EC]/80'
            ]"
            :id="`nav-link-${item.id}`"
          >
            <component 
              :is="item.icon" 
              :class="['h-3.5 w-3.5', currentView === item.id ? 'text-white' : 'text-[#9D9689]']" 
            />
            <span class="font-serif">{{ item.label }}</span>
          </button>
        </template>
      </nav>

      <!-- Connection Mode Status and User Profile Widget -->
      <div class="flex items-center space-x-4" id="nav-actions">
        <!-- Engine Connection Banner -->
        <div class="hidden lg:flex items-center space-x-2 rounded-full border border-[#E5E1DA] bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#9D9689] shadow-sm" id="engine-status-badge">
          <span class="relative flex h-2 w-2">
            <span :class="['animate-ping absolute inline-flex h-full w-full rounded-full opacity-75', isEngineLive ? 'bg-black' : 'bg-amber-500']"></span>
            <span :class="['relative inline-flex rounded-full h-2 w-2', isEngineLive ? 'bg-black' : 'bg-amber-500']"></span>
          </span>
          <span class="font-serif font-semibold">
            {{ isEngineLive ? 'Replicate Engine Active' : 'Sandbox Emulator' }}
          </span>
        </div>

        <div v-if="user" class="flex items-center space-x-3 border-l border-[#E5E1DA] pl-4">
          <div class="hidden sm:block text-right">
            <span class="block text-xs font-bold text-[#1A1A1A]">{{ user.name }}</span>
            <span class="block text-[9px] font-serif uppercase tracking-widest text-[#9D9689]">Premium Member</span>
          </div>
          
          <!-- Profile Avatar Triggering Dashboard -->
          <button 
            @click="emitSetView('dashboard')"
            class="group relative h-9 w-9 overflow-hidden rounded-full border border-black hover:ring-2 hover:ring-black transition-all shadow-sm focus:outline-none"
            id="user-avatar-btn"
          >
            <img 
              :src="user.avatar" 
              :alt="user.name" 
              referrerpolicy="no-referrer"
              class="h-full w-full object-cover transition-transform group-hover:scale-110" 
            />
          </button>
        </div>
      </div>

    </div>

    <!-- Mobile view sub-ribbon -->
    <div class="md:hidden flex items-center justify-around border-t border-[#E5E1DA] bg-white px-2 py-2 text-xs font-medium overflow-x-auto gap-1">
      <template v-for="item in navItems" :key="item.id">
        <button
          v-if="!(item.authRequired && !user) && !(item.id === 'landing' && user)"
          @click="emitSetView(item.id)"
          :class="[
            'flex items-center space-x-1.5 px-3 py-1.5 rounded-full whitespace-nowrap text-[10px] uppercase font-bold tracking-wider',
            currentView === item.id ? 'bg-black text-white font-bold' : 'text-[#9D9689] hover:text-[#1A1A1A]'
          ]"
        >
          <component :is="item.icon" class="h-3.5 w-3.5" />
          <span class="font-serif">{{ item.label }}</span>
        </button>
      </template>
    </div>
  </header>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { 
  Sparkles, 
  Shirt, 
  Library, 
  Images, 
  Layers, 
  LayoutDashboard 
} from 'lucide-vue-next';
import { UserProfile } from '../types';

defineProps<{
  currentView: string;
  user: UserProfile | null;
  isEngineLive: boolean;
}>();

const emit = defineEmits<{
  (e: 'setView', view: string): void;
  (e: 'logout'): void;
}>();

const navItems = [
  { id: 'landing', label: 'Home', icon: Shirt, authRequired: false },
  { id: 'catalog', label: 'Wardrobe', icon: Library, authRequired: false },
  { id: 'studio', label: 'AI Try-On Studio', icon: Sparkles, authRequired: true },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, authRequired: true },
  { id: 'photos', label: 'My Posing Library', icon: Images, authRequired: true },
  { id: 'saved', label: 'Saved Looks', icon: Layers, authRequired: true },
];

const emitSetView = (view: string) => {
  emit('setView', view);
};
</script>
