<template>
  <div class="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="dashboard-screen">
    
    <!-- 1. Header Hero Panel -->
    <div class="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-[#E5E1DA] pb-8">
      <div class="flex items-center space-x-4">
        <div class="h-16 w-16 overflow-hidden rounded-full border border-[#E5E1DA] bg-[#F2F0EC] shadow-sm">
          <img :src="user.avatar" referrerpolicy="no-referrer" :alt="user.name" class="h-full w-full object-cover animate-fade-in" />
        </div>
        <div>
          <span class="block text-[8px] font-mono tracking-widest text-[#9D9689] uppercase font-bold">Curator Profile</span>
          <h1 class="text-xl sm:text-2xl font-serif font-black text-[#1A1A1A] uppercase tracking-tight mt-0.5">{{ user.name }}</h1>
          <p class="text-[10px] text-[#9D9689] font-medium mt-0.5">Joined: {{ formatDate(user.created_at) }}</p>
        </div>
      </div>

      <div class="flex gap-3 w-full md:w-auto">
        <button
          @click="$emit('setView', 'studio')"
          class="flex-1 md:flex-none flex items-center justify-center space-x-2 rounded-full bg-black text-white px-6 py-3.5 text-xs font-serif font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all shadow-sm cursor-pointer"
          id="dash-btn-studio"
        >
          <Wand2 class="h-4 w-4" />
          <span>Launch Studio</span>
        </button>
        
        <button
          @click="$emit('setView', 'catalog')"
          class="flex-1 md:flex-none flex items-center justify-center space-x-2 rounded-full border border-[#E5E1DA] bg-white px-6 py-3.5 text-xs font-serif font-bold text-black uppercase tracking-widest hover:bg-[#F2F0EC] transition-all cursor-pointer shadow-sm"
          id="dash-btn-wardrobe"
        >
          <span>Browse Outfits</span>
          <ArrowUpRight class="h-4 w-4 text-[#9D9689]" />
        </button>
      </div>
    </div>

    <!-- 2. Micro Stats Board -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4" id="stat-cards-deck">
      <div class="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
        <span class="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase">Profile postures</span>
        <div class="flex items-baseline justify-between pt-1">
          <span class="text-2xl font-serif font-black text-[#1A1A1A]">{{ photos.length }}</span>
          <ImageIcon class="h-4 w-4 text-[#9D9689]" />
        </div>
      </div>

      <div class="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
        <span class="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase">Saved lookbook</span>
        <div class="flex items-baseline justify-between pt-1">
          <span class="text-2xl font-serif font-black text-[#1A1A1A]">{{ savedLooks.length }}</span>
          <Layers class="h-4 w-4 text-[#9D9689]" />
        </div>
      </div>

      <div class="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
        <span class="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase">Active Studio Outfit</span>
        <div class="text-xs truncate font-serif italic text-black font-semibold pt-1.5">
          {{ savedLooks.length > 0 && savedLooks[0].generated_look ? savedLooks[0].generated_look.outfit_title : 'No outfits selected' }}
        </div>
      </div>

      <div class="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
        <span class="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase font-semibold">Couture Engine</span>
        <div class="flex items-center space-x-1.5 pt-1.5">
          <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span class="text-xs font-bold text-[#1A1A1A]">Cloud Native Live</span>
        </div>
      </div>
    </div>

    <!-- 3. Main Row Partition -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      <!-- Left Part: Poses Upload Panel -->
      <div class="lg:col-span-6 space-y-4" id="dashboard-photos-box">
        <div class="flex items-center justify-between">
          <h2 class="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">Your Base Postures</h2>
          <button 
            @click="$emit('setView', 'photos')" 
            class="text-xs text-black font-bold hover:underline decoration-neutral-300 underline-offset-4"
          >
            Configure Poses
          </button>
        </div>

        <div v-if="photos.length === 0" class="rounded-3xl border border-dashed border-[#E5E1DA] bg-[#F2F0EC]/10 p-8 text-center space-y-3">
          <p class="text-xs text-[#9D9689] font-medium">You haven't uploaded any postures yet. Create one to enable AI testing.</p>
          <button
            @click="$emit('setView', 'photos')"
            class="inline-flex rounded-full bg-black text-white font-serif font-bold uppercase tracking-widest text-[10px] px-4 py-2 hover:bg-neutral-800 transition-all cursor-pointer shadow-sm"
          >
            Upload Pose
          </button>
        </div>
        
        <div v-else class="grid grid-cols-3 gap-3">
          <div 
            v-for="photo in photos" 
            :key="photo.id"
            @click="$emit('selectPhoto', photo.id)"
            :class="[
              'group relative aspect-[3/4] overflow-hidden rounded-2xl border cursor-pointer bg-[#F2F0EC] transition-all animate-fade-in',
              photo.is_selected 
                ? 'border-black ring-1 ring-black scale-[1.02]' 
                : 'border-[#E5E1DA] opacity-80 hover:opacity-100 hover:border-black'
            ]"
            :id="`pose-frame-${photo.id}`"
          >
            <img :src="photo.url" referrerpolicy="no-referrer" alt="Pose" class="h-full w-full object-cover transition-transform group-hover:scale-105" />
            
            <div v-if="photo.is_selected" class="absolute top-2 left-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-white shadow">
              <CheckCircle2 class="h-3.5 w-3.5" />
            </div>

            <button
              @click.stop="$emit('deletePhoto', photo.id)"
              class="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded bg-black/85 text-white border border-neutral-800 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all"
              title="Remove Photo"
            >
              <Trash2 class="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      <!-- Right Part: Saved looks snapshots -->
      <div class="lg:col-span-6 space-y-4" id="dashboard-recent-looks">
        <div class="flex items-center justify-between">
          <h2 class="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">Recently Saved Looks</h2>
          <button 
            @click="$emit('setView', 'saved')" 
            class="text-xs text-black font-bold hover:underline decoration-neutral-300 underline-offset-4"
          >
            See all lookbooks
          </button>
        </div>

        <div v-if="savedLooks.length === 0" class="rounded-3xl border border-dashed border-[#E5E1DA] bg-[#F2F0EC]/10 p-8 text-center space-y-3">
          <p class="text-xs text-[#9D9689] font-medium">No recently saved looks. Combine outfits in the studio to generate photos!</p>
          <button
            @click="$emit('setView', 'studio')"
            class="inline-flex rounded-full bg-black text-white font-serif font-bold uppercase tracking-widest text-[10px] px-4 py-2 hover:bg-neutral-800 transition-all cursor-pointer shadow-sm"
          >
            Go to Studio
          </button>
        </div>
        
        <div v-else class="grid grid-cols-2 gap-4">
          <div 
            v-for="look in savedLooks.slice(0, 2)" 
            :key="look.id"
            @click="$emit('setView', 'saved')"
            class="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E1DA] bg-white hover:border-black transition-all cursor-pointer shadow-sm animate-fade-in"
          >
            <div class="relative aspect-[3/4] overflow-hidden bg-[#F2F0EC]">
              <img 
                :src="look.generated_look?.generated_image_url" 
                referrerpolicy="no-referrer"
                :alt="look.generated_look?.outfit_title" 
                class="h-full w-full object-cover transition-transform group-hover:scale-102"
              />
              <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-6">
                <p class="truncate text-xs font-serif font-bold text-white italic animate-fade-in">{{ look.generated_look?.outfit_title }}</p>
                <p class="text-[9px] font-mono text-white/80 font-semibold uppercase tracking-wider mt-0.5">{{ look.generated_look?.category_tried || 'VTON Fit' }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { Image as ImageIcon, Layers, Wand2, Trash2, CheckCircle2, ArrowUpRight } from 'lucide-vue-next';
import { UserProfile, UserPhoto, SavedLook } from '../types';

defineProps<{
  user: UserProfile;
  photos: UserPhoto[];
  savedLooks: SavedLook[];
}>();

defineEmits<{
  (e: 'selectPhoto', id: string): void;
  (e: 'deletePhoto', id: string): void;
  (e: 'setView', view: string): void;
}>();

const formatDate = (val: string | number) => {
  return new Date(val).toLocaleDateString();
};
</script>
