<template>
  <div class="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="upload-pose-screen">
    
    <!-- Title -->
    <div class="space-y-1.5 text-center sm:text-left border-b border-[#E5E1DA] pb-6">
      <h1 class="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A] flex items-center justify-center sm:justify-start gap-2">
        <Images class="h-6 w-6 text-[#9D9689]" />
        <span>Silhouette <span class="italic text-[#9D9689]">Postures</span></span>
      </h1>
      <p class="text-xs text-[#9D9689] font-medium max-w-md">
        Align and upload the postures you intend to use inside the AI try-on models. Form-fitting clothes work best.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      
      <!-- Left column: Upload interaction -->
      <div class="lg:col-span-6 space-y-6">
        <div class="bg-white border border-[#E5E1DA] rounded-3xl p-5 sm:p-6 space-y-6 shadow-sm">
          <UploadZone
            :selectedUrl="activePhoto ? activePhoto.url : null"
            @imageSelected="$emit('uploadPhoto', $event)"
            @clear="$emit('selectPhoto', '')"
          />

          <!-- Quick Web Camera Simulator Option -->
          <div class="pt-4 border-t border-[#E5E1DA] flex items-center justify-between">
            <div>
              <h4 class="text-xs font-serif font-bold text-[#1A1A1A]">Fast Web Camera</h4>
              <p class="text-[10px] text-[#9D9689] font-medium mt-0.5">Capture live positioning frames through your browser.</p>
            </div>
            <button
              @click="handleSimulatedCameraShot"
              class="flex items-center space-x-1 px-4 py-2 rounded-full border border-[#E5E1DA] hover:border-black bg-white hover:bg-neutral-50 text-[10px] uppercase font-serif font-black tracking-widest text-[#1A1A1A] transition-all cursor-pointer"
              id="btn-upload-camera"
            >
              <Camera class="h-3.5 w-3.5 text-[#9D9689]" />
              <span>Simulate webcam</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Right column: List of existing images -->
      <div class="lg:col-span-6 space-y-4">
        <h2 class="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">Posing Library ({{ photos.length }})</h2>
        
        <div v-if="photos.length === 0" class="rounded-2xl border border-dashed border-[#E5E1DA] p-12 text-center text-[#9D9689] space-y-3 bg-[#F2F0EC]/10">
          <AlertCircle class="h-6 w-6 text-[#9D9689] mx-auto animate-pulse" />
          <p class="text-xs font-semibold">Your posture library is currently blank.</p>
        </div>
        
        <div v-else class="grid grid-cols-2 sm:grid-cols-3 gap-4" id="upload-pose-grid">
          <div 
            v-for="photo in photos" 
            :key="photo.id"
            @click="$emit('selectPhoto', photo.id)"
            :class="[
              'group relative aspect-[3/4] overflow-hidden rounded-2xl border bg-[#F2F0EC] transition-all cursor-pointer animate-fade-in',
              photo.is_selected 
                ? 'border-black ring-1 ring-black scale-[1.02]' 
                : 'border-[#E5E1DA] opacity-80 hover:opacity-100'
            ]"
            :id="`saved-pose-${photo.id}`"
          >
            <img :src="photo.url" referrerpolicy="no-referrer" alt="Postures" class="h-full w-full object-cover transition-transform group-hover:scale-103" />
            
            <!-- Selected badge -->
            <div v-if="photo.is_selected" class="absolute top-3 left-3 flex h-6 w-6 items-center justify-center rounded-full bg-black text-white shadow">
              <CheckCircle2 class="h-3.5 w-3.5 stroke-[3]" />
            </div>

            <!-- Meta info bottom hover overlay -->
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-3 pt-6 flex items-end justify-between opacity-0 group-hover:opacity-100 transition-opacity">
              <span class="text-[8px] font-mono text-white/80">
                {{ formatDate(photo.created_at) }}
              </span>
              <button
                @click.stop="$emit('deletePhoto', photo.id)"
                class="p-1 rounded bg-black/85 border border-[#E5E1DA] text-red-400 hover:text-red-300 pointer-events-auto"
                title="Delete photo"
                :id="`btn-pose-delete-${photo.id}`"
              >
                <Trash2 class="h-3.5 w-3.5" />
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { computed, defineProps, defineEmits } from 'vue';
import { Images, CheckCircle2, Camera, AlertCircle, Trash2 } from 'lucide-vue-next';
import { UserPhoto } from '../types';
import UploadZone from './UploadZone.vue';

const props = defineProps<{
  photos: UserPhoto[];
}>();

const emit = defineEmits<{
  (e: 'uploadPhoto', base64: string): void;
  (e: 'selectPhoto', id: string): void;
  (e: 'deletePhoto', id: string): void;
}>();

const activePhoto = computed(() => {
  return props.photos.find(p => p.is_selected) || null;
});

const handleSimulatedCameraShot = () => {
  const simulatedPostures = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=600'
  ];
  const pickedUrl = simulatedPostures[Math.floor(Math.random() * simulatedPostures.length)];
  emit('uploadPhoto', pickedUrl);
  alert('📸 Profile Pose captured! Your camera input has been aligned securely.');
};

const formatDate = (val: string | number) => {
  return new Date(val).toLocaleDateString();
};
</script>
