<template>
  <div class="space-y-6" id="upload-zone-wrapper">
    <div class="text-center sm:text-left">
      <h3 class="text-base font-serif font-black tracking-wide text-[#1A1A1A] uppercase">Set Up Fit Profile Photo</h3>
      <p class="mt-1.5 text-xs text-[#9D9689] font-medium">
        Upload a high-quality, standing full-body photo with neutral background or choose an instant test preview model below.
      </p>
    </div>

    <div v-if="error" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 font-sans" id="upload-error-banner">
      {{ error }}
    </div>

    <div v-if="selectedUrl" class="relative overflow-hidden rounded-3xl border border-[#E5E1DA] bg-white p-4 shadow-sm" id="upload-preview-active">
      <div class="flex flex-col sm:flex-row items-center gap-5">
        <div class="relative aspect-[3/4] h-52 w-39 overflow-hidden rounded-2xl bg-[#F2F0EC] border border-[#E5E1DA] shadow-sm">
          <img 
            :src="selectedUrl" 
            alt="Selected Pose" 
            referrerpolicy="no-referrer"
            class="h-full w-full object-cover" 
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div class="absolute bottom-3 left-3 flex items-center space-x-1.5 rounded-full bg-black px-2.5 py-1 text-[8px] text-white font-mono uppercase font-bold">
            <CheckCircle2 class="h-3 w-3 text-white" />
            <span>Base Profile</span>
          </div>
        </div>

        <div class="flex-1 text-center sm:text-left space-y-3">
          <div class="space-y-1">
            <h4 class="text-xs font-serif font-bold text-[#1A1A1A] uppercase tracking-wider">Profile Photo Coupled</h4>
            <p class="text-xs text-[#9D9689] font-medium">
              Ready to be coupled with garments from our collections. Form-fitting coordinates output the tightest diffusion passes.
            </p>
          </div>

          <div class="flex flex-wrap gap-2 justify-center sm:justify-start">
            <button
              type="button"
              @click="triggerFileSelect"
              class="flex items-center space-x-1.5 rounded-full border border-[#E5E1DA] bg-white hover:border-black px-4 py-2 text-xs font-serif font-bold uppercase tracking-widest text-[#1A1A1A] transition-all cursor-pointer shadow-sm"
              id="btn-upload-replace"
            >
              <Camera class="h-3.5 w-3.5 text-[#9D9689]" />
              <span>Choose Another</span>
            </button>
            <button
              type="button"
              @click="$emit('clear')"
              class="flex items-center space-x-1.5 rounded-full border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2 text-xs font-serif font-bold uppercase tracking-widest transition-all cursor-pointer shadow-sm"
              id="btn-upload-clear"
            >
              <Trash2 class="h-3.5 w-3.5" />
              <span>Clear Photo</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      v-else
      @dragover.prevent="handleDragOver"
      @dragleave="handleDragLeave"
      @drop.prevent="handleDrop"
      @click="triggerFileSelect"
      :class="[
        'group relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center transition-all duration-300 cursor-pointer',
        isDragging
          ? 'border-black bg-[#F2F0EC]/30 scale-[0.99]'
          : 'border-[#E5E1DA] bg-[#F2F0EC]/10 hover:border-black hover:bg-[#F2F0EC]/20'
      ]"
      id="upload-dropzone-click"
    >
      <input
        ref="fileInputRef"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        class="hidden"
        @change="handleFileChange"
      />

      <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F0EC] text-[#1A1A1A] group-hover:bg-black group-hover:text-white transition-all shadow-sm">
        <UploadCloud class="h-6 w-6" />
      </div>

      <p class="mt-4 text-xs font-serif font-bold text-[#1A1A1A] tracking-wider uppercase">
        Drag and drop portrait here, or <span class="underline decoration-black decoration-1 underline-offset-4 group-hover:text-neutral-700">browse folder</span>
      </p>
      <p class="mt-2 text-[10px] text-[#9D9689] font-medium">
        Supports PNG, JPEG or JPG (Up to 12MB. Neutral white balance fits best)
      </p>
    </div>

    <!-- Suggested Fast Trial Models -->
    <div v-if="!selectedUrl" class="space-y-3" id="suggested-poses-list">
      <div class="flex items-center justify-between">
        <h4 class="text-[10px] font-serif font-bold uppercase tracking-widest text-[#9D9689]">Or choose an instant preview silhouette:</h4>
      </div>

      <div class="grid grid-cols-3 gap-3">
        <div
          v-for="pose in RECOMMENDED_POSES"
          :key="pose.id"
          @click="$emit('imageSelected', pose.url)"
          class="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#E5E1DA] bg-white p-1.5 transition-all hover:border-black shadow-sm"
          :id="`preset-pose-${pose.id}`"
        >
          <div class="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#F2F0EC]">
            <img
              :src="pose.url"
              :alt="pose.name"
              referrerpolicy="no-referrer"
              class="h-full w-full object-cover transition-transform group-hover:scale-105 animate-fade-in"
            />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2 pt-4">
              <p class="truncate text-[10px] font-serif font-bold text-white italic">{{ pose.name }}</p>
              <p class="text-[8px] font-mono text-white/75 font-semibold tracking-wider uppercase">{{ pose.gender }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits } from 'vue';
import { UploadCloud, CheckCircle2, Camera, Trash2 } from 'lucide-vue-next';

defineProps<{
  selectedUrl: string | null;
}>();

const emit = defineEmits<{
  (e: 'imageSelected', base64String: string): void;
  (e: 'clear'): void;
}>();

const isDragging = ref(false);
const error = ref<string | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);

const RECOMMENDED_POSES = [
  {
    id: 'pose-female',
    name: 'Standard Female Model',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    gender: 'Women'
  },
  {
    id: 'pose-male',
    name: 'Standard Male Model',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    gender: 'Men'
  },
  {
    id: 'pose-female-2',
    name: 'Casual Dress Frame',
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600',
    gender: 'Women'
  }
];

const processFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    error.value = 'Unsupported format. Please select a JPEG or PNG image.';
    return;
  }
  if (file.size > 12 * 1024 * 1024) {
    error.value = 'File is too heavy (Max 12MB). Please select a compressed fashion photo.';
    return;
  }

  error.value = null;
  const reader = new FileReader();
  reader.onload = (e) => {
    if (e.target?.result && typeof e.target.result === 'string') {
      emit('imageSelected', e.target.result);
    }
  };
  reader.onerror = () => {
    error.value = 'An error occurred while loading the file.';
  };
  reader.readAsDataURL(file);
};

const handleDragOver = () => {
  isDragging.value = true;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const handleDrop = (e: DragEvent) => {
  isDragging.value = false;
  if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
    processFile(e.dataTransfer.files[0]);
  }
};

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    processFile(target.files[0]);
  }
};

const triggerFileSelect = () => {
  fileInputRef.value?.click();
};
</script>
