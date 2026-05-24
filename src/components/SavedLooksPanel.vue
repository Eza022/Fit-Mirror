<template>
  <div class="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="saved-looks-screen">
    
    <!-- Title -->
    <div class="space-y-1.5 text-center sm:text-left border-b border-[#E5E1DA] pb-6">
      <h1 class="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A] flex items-center justify-center sm:justify-start gap-2">
        <Layers class="h-6 w-6 text-[#9D9689]" />
        <span>My Generative <span class="italic text-[#9D9689]">Lookbook</span></span>
      </h1>
      <p class="text-xs text-[#9D9689] font-medium max-w-md">
        Scroll through your virtual fitting sessions. Drag comparisons to analyze before/after matches, or download files to share with friends.
      </p>
    </div>

    <div v-if="savedLooks.length === 0" class="py-12" id="saved-looks-empty">
      <div class="text-center rounded-3xl border border-[#E5E1DA] p-12 bg-white max-w-sm mx-auto space-y-4 shadow-sm">
        <LayoutTemplate class="h-8 w-8 text-[#9D9689]/70 mx-auto" />
        <h3 class="text-base font-serif font-bold text-[#1A1A1A]">No Saved Looks</h3>
        <p class="text-xs text-[#9D9689] font-medium leading-relaxed">
          Your lookbook is currently empty. Run AI outfits inside the Try-On studio and select "Save Look" to compile them.
        </p>
      </div>
    </div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="saved-looks-grid">
      <div 
        v-for="look in savedLooks"
        :key="look.id"
        class="group relative flex flex-col overflow-hidden rounded-3xl border border-[#E5E1DA] bg-white p-4 space-y-4 shadow-sm hover:border-black transition-all animate-fade-in"
        :id="`saved-look-card-${look.id}`"
      >
        <!-- 1. Before/After Interactive Slidability -->
        <div 
          ref="containerRefs"
          :data-look-id="look.id"
          @mousemove="handleMouseMove(look.id, $event)"
          @mouseup="handleMouseUp"
          @mouseleave="handleMouseUp"
          @touchmove="handleTouchMove(look.id, $event)"
          class="before-after-slider relative aspect-[3/4] w-full rounded-2xl bg-[#F2F0EC] overflow-hidden cursor-ew-resize border border-[#E5E1DA] shadow-inner select-none"
        >
          <!-- Before Frame (Standing Human Pose) -->
          <img 
            :src="look.generated_look?.user_image_url" 
            alt="Pose Base" 
            referrerpolicy="no-referrer"
            class="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
          />
          <div class="absolute top-2.5 left-2.5 bg-black text-white px-2 py-0.5 rounded text-[8px] tracking-wider font-mono select-none uppercase font-bold">
            Pose Source
          </div>

          <!-- After Frame (AI Dress Transfer) -->
          <div 
            class="absolute inset-y-0 right-0 overflow-hidden text-clip"
            :style="{ left: `${getSliderPos(look.id)}%` }"
          >
            <img 
              :src="look.generated_look?.generated_image_url" 
              alt="AI Styled Match" 
              referrerpolicy="no-referrer"
              class="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
              :style="getImageStyle(look.id)"
            />
            <div class="absolute top-2.5 right-2.5 bg-white text-black font-serif font-bold border border-black px-2 py-0.5 rounded text-[8px] tracking-wider select-none uppercase shadow-sm">
              AI Wear Attached
            </div>
          </div>

          <!-- Divider Line Handle -->
          <div 
            @mousedown="handleMouseDown"
            @touchstart="handleMouseDown"
            class="absolute inset-y-0 w-1 bg-white cursor-ew-resize flex items-center justify-center"
            :style="{ left: `${getSliderPos(look.id)}%` }"
          >
            <div class="h-6 w-6 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow border border-black/20 pointer-events-none">
              <RefreshCw class="h-2.5 w-2.5 text-[#9D9689]" />
            </div>
          </div>
        </div>

        <!-- 2. Metadata -->
        <div class="space-y-2">
          <div class="flex items-start justify-between">
            <div>
              <h4 class="text-xs font-serif font-black text-[#1A1A1A] line-clamp-1">{{ look.generated_look?.outfit_title }}</h4>
              <p class="text-[9px] font-mono text-[#9D9689] uppercase tracking-wider mt-0.5 font-bold">
                {{ look.generated_look?.category_tried || 'Virtual fitting' }} • Curator Look
              </p>
            </div>

            <button
              @click="$emit('deleteLook', look.id)"
              class="text-[#9D9689] hover:text-red-600 p-1.5 rounded-full hover:bg-rose-50 transition-colors"
              title="De-register look"
              :id="`btn-look-delete-${look.id}`"
            >
              <Trash2 class="h-3.5 w-3.5" />
            </button>
          </div>

          <!-- 3. Action Rows -->
          <div class="flex gap-2 pt-3 border-t border-[#E5E1DA]">
            <button
              @click="handleDownload(look.generated_look)"
              class="flex-1 flex items-center justify-center space-x-1.5 rounded-full border border-[#E5E1DA] bg-white py-2 text-[10px] font-serif font-bold uppercase tracking-widest text-[#1A1A1A] hover:bg-[#F2F0EC] transition-all cursor-pointer shadow-sm"
              :id="`btn-look-download-${look.id}`"
            >
              <Download class="h-3 w-3 text-[#9D9689]" />
              <span>Download</span>
            </button>

            <button
              @click="handleShare(look.generated_look)"
              class="flex-1 flex items-center justify-center space-x-1.5 rounded-full border border-[#E5E1DA] bg-white py-2 text-[10px] font-serif font-bold uppercase tracking-widest text-black hover:bg-neutral-100 transition-all cursor-pointer shadow-sm"
              :id="`btn-look-share-${look.id}`"
            >
              <Share2 class="h-3 w-3 text-[#9D9689]" />
              <span>Copy link</span>
            </button>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits, onMounted, onUnmounted } from 'vue';
import { Layers, Trash2, Download, Share2, LayoutTemplate, RefreshCw } from 'lucide-vue-next';
import { SavedLook, GeneratedLook } from '../types';

defineProps<{
  savedLooks: SavedLook[];
}>();

defineEmits<{
  (e: 'deleteLook', id: string): void;
}>();

const sliderPositions = ref<Record<string, number>>({});
const isDragging = ref(false);
const containerRefs = ref<HTMLDivElement[] | null>(null);
const containerWidths = ref<Record<string, number>>({});

const updateWidths = () => {
  if (containerRefs.value) {
    const list = containerRefs.value;
    list.forEach((el: any) => {
      const lookId = el?.getAttribute('data-look-id');
      if (lookId) {
        containerWidths.value[lookId] = el.getBoundingClientRect().width;
      }
    });
  }
};

onMounted(() => {
  updateWidths();
  window.addEventListener('resize', updateWidths);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateWidths);
});

const getSliderPos = (lookId: string) => {
  return sliderPositions.value[lookId] !== undefined ? sliderPositions.value[lookId] : 50;
};

const getImageStyle = (lookId: string) => {
  const width = containerWidths.value[lookId] || 385;
  const sliderPos = getSliderPos(lookId);
  return {
    width: `${width}px`,
    left: `-${(sliderPos / 100) * width}px`,
    maxWidth: 'none'
  };
};

const handleDownload = async (look: GeneratedLook) => {
  try {
    const response = await fetch(look.generated_image_url);
    const blob = await response.blob();
    const localUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = localUrl;
    link.download = `${look.outfit_title || 'fitmirror'}-look.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(localUrl);
  } catch (e) {
    window.open(look.generated_image_url, '_blank');
  }
};

const handleShare = (look: GeneratedLook) => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(look.generated_image_url);
    alert('🔒 Lookbook URL copied securely to clipboard!');
  } else {
    alert(`Share link: ${look.generated_image_url}`);
  }
};

const handleMove = (lookId: string, clientX: number) => {
  const container = containerRefs.value?.find((el: any) => el?.getAttribute('data-look-id') === lookId);
  if (!container) return;

  const rect = container.getBoundingClientRect();
  const x = clientX - rect.left;
  const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
  sliderPositions.value[lookId] = percentage;
  containerWidths.value[lookId] = rect.width;
};

const handleMouseDown = () => {
  isDragging.value = true;
};

const handleMouseUp = () => {
  isDragging.value = false;
};

const handleMouseMove = (lookId: string, e: MouseEvent) => {
  if (!isDragging.value) return;
  handleMove(lookId, e.clientX);
};

const handleTouchMove = (lookId: string, e: TouchEvent) => {
  if (e.touches.length > 0) {
    handleMove(lookId, e.touches[0].clientX);
  }
};
</script>
