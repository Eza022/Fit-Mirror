<template>
  <div class="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="tryon-studio-screen">
    
    <!-- 1. Header Column -->
    <div class="space-y-1.5 border-b border-[#E5E1DA] pb-6 text-center sm:text-left">
      <h1 class="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A] flex items-center justify-center sm:justify-start gap-2">
        <Sparkles class="h-6 w-6 text-black animate-pulse" />
        <span>Try-On <span class="italic text-[#9D9689]">Studio</span></span>
      </h1>
      <p class="text-xs text-[#9D9689] font-medium max-w-xl">
        Coordinate human postures with clothing items. Run our luxury virtual try-on models to generate and download immediate virtual trials.
      </p>
    </div>

    <div v-if="errorText" class="flex items-center space-x-2 rounded-2xl border border-red-250/40 bg-red-250/20 px-4 py-3 text-xs text-red-200" id="studio-error-banner">
      <AlertCircle class="h-4 w-4 text-red-400 shrink-0" />
      <span>{{ errorText }}</span>
    </div>

    <!-- 2. Main Workbench Row -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      
      <!-- Left Workbench Widget: Poses or Selection controls (Col size: 5) -->
      <div class="lg:col-span-5 space-y-6 bg-white border border-[#E5E1DA] rounded-3xl p-5 sm:p-6 shadow-sm">
        
        <!-- Posture Configurator block -->
        <div class="space-y-4">
          <h3 class="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">1. Base Posture Portrait</h3>
          
          <div v-if="activePhoto" class="relative overflow-hidden rounded-2xl border border-[#E5E1DA] bg-[#F2F0EC]/30 p-4 flex gap-4 items-center animate-fade-in">
            <div class="aspect-[3/4] h-28 w-21 overflow-hidden rounded-xl border border-[#E5E1DA] bg-white shadow-sm">
              <img :src="activePhoto.url" referrerpolicy="no-referrer" alt="Active Pose" class="h-full w-full object-cover" />
            </div>
            <div class="flex-1 space-y-2">
              <div>
                <span class="inline-flex items-center space-x-1.5 rounded-full bg-black px-3 py-1 text-[8px] font-mono tracking-wider text-white uppercase font-bold text-center">
                  <CheckCircle2 class="h-3 w-3 text-white" />
                  <span>Pose Bound</span>
                </span>
                <h4 class="text-xs font-serif font-bold text-[#1A1A1A] mt-1.5">Ready for virtual fitting</h4>
              </div>
              <button
                @click="$emit('selectPhoto', '')"
                class="text-[10px] uppercase font-serif tracking-widest font-black text-[#9D9689] hover:text-black hover:underline underline-offset-4"
              >
                Change posture
              </button>
            </div>
          </div>
          
          <UploadZone
            v-else
            :selectedUrl="null"
            @imageSelected="$emit('uploadPhoto', $event)"
            @clear="() => {}"
          />
        </div>

        <!-- Clothes selection sandbox block -->
        <div class="space-y-4 pt-4 border-t border-[#E5E1DA]">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">2. Selected Pieces</h3>
            <button
              v-if="selectedGarments.length > 0"
              @click="$emit('clearGarments')"
              class="text-[10px] font-mono uppercase tracking-widest text-[#9D9689] hover:text-black"
            >
              Clear all
            </button>
          </div>

          <div v-if="selectedGarments.length === 0" class="rounded-2xl border-2 border-dashed border-[#E5E1DA] p-8 text-center bg-[#F2F0EC]/10 space-y-2.5">
            <p class="text-xs text-[#9D9689] font-medium">No garments selected inside sandbox room.</p>
            <p class="text-[9px] text-[#9D9689] font-sans font-bold">Select high-fashion apparel components from the directory below.</p>
          </div>
          
          <div v-else class="space-y-2">
            <div 
              v-for="garm in selectedGarments" 
              :key="garm.id"
              class="flex items-center justify-between rounded-2xl border border-[#E5E1DA] bg-white p-2.5 shadow-sm"
            >
              <div class="flex items-center space-x-3">
                <div class="h-10 w-8 overflow-hidden rounded bg-[#F2F0EC] border border-[#E5E1DA]">
                  <img :src="garm.image_url" referrerpolicy="no-referrer" :alt="garm.title" class="h-full w-full object-cover" />
                </div>
                <div>
                  <h4 class="text-xs font-bold text-[#1A1A1A] line-clamp-1">{{ garm.title }}</h4>
                  <span class="text-[9px] font-serif font-bold text-[#9D9689] uppercase">{{ garm.category }}</span>
                </div>
              </div>

              <button
                @click="$emit('selectGarmentToggle', garm)"
                class="text-[10px] font-serif font-bold uppercase text-[#9D9689] hover:text-red-500 px-2 py-1"
              >
                Remove
              </button>
            </div>
          </div>
        </div>

        <!-- Trigger VTON Synthesis -->
        <button
          @click="handleVirtualFitting"
          :disabled="isGenerating || !activePhoto || selectedGarments.length === 0"
          class="w-full flex items-center justify-center space-x-2.5 rounded-full bg-black text-white p-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-98 disabled:opacity-40 transition-all shadow-md cursor-pointer font-serif"
          id="btn-trigger-vton"
        >
          <Wand2 class="h-4 w-4 animate-bounce" />
          <span>{{ isGenerating ? 'Stitching Couture Set...' : 'Run Virtual Try-On' }}</span>
        </button>

      </div>

      <!-- Right Workbench Widget: Output Result Frame (Col size: 7) -->
      <div class="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#E5E1DA] bg-white p-5 sm:p-6 shadow-sm" id="studio-results-frame">
        
        <!-- Progress Indicators -->
        <div v-if="isGenerating" class="flex flex-col items-center justify-center py-20 my-auto text-center space-y-6" id="vton-loader-layout">
          <div class="relative flex items-center justify-center">
            <div class="absolute h-16 w-16 animate-ping rounded-full border border-black opacity-10" />
            <div class="h-12 w-12 rounded-full border border-black bg-white flex items-center justify-center text-black shadow-md">
              <RefreshCw class="h-5 w-5 animate-spin" />
            </div>
          </div>
          <div class="space-y-1.5 max-w-sm">
            <span class="block text-[9px] font-mono tracking-widest text-[#9D9689] uppercase font-bold animate-pulse">Fitting Engine Initiated</span>
            <p class="text-xs font-serif font-bold text-[#1A1A1A]">{{ generationStep }}</p>
            <p class="text-[10px] text-[#9D9689] font-medium">Est. time: 14s. Standard diffusion passes running in backend container...</p>
          </div>
        </div>

        <!-- Idle / Select Clothes instruction screen -->
        <div v-else-if="!resultLook" class="flex flex-col items-center justify-center py-24 my-auto text-center space-y-4" id="vton-idle-layout">
          <div class="h-12 w-12 rounded-full border border-[#E5E1DA] bg-[#F2F0EC]/50 flex items-center justify-center text-[#9D9689]">
            <Compass class="h-5 w-5" />
          </div>
          <div class="space-y-1">
            <h4 class="text-sm font-serif font-bold text-[#1A1A1A]">Awaiting Studio Coordinates</h4>
            <p class="text-xs text-[#9D9689] max-w-xs font-medium">
              Upload your pose photo on the left panel, select items from our wardrobe catalog, and launch couture model.
            </p>
          </div>
        </div>

        <!-- Succeeded Result View -->
        <div v-else class="space-y-6 flex-1 flex flex-col justify-between" id="vton-success-layout">
          
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-1">
            <!-- Visual rendering block -->
            <div 
              ref="sliderContainerRef"
              @mousemove="handleSliderMouseMove"
              @mouseup="handleSliderMouseUp"
              @mouseleave="handleSliderMouseUp"
              @touchmove="handleSliderTouchMove"
              class="before-after-slider md:col-span-7 aspect-[3/4] w-full rounded-2xl bg-[#F2F0EC] overflow-hidden relative border border-[#E5E1DA] shadow-sm cursor-ew-resize select-none" 
              id="vton-output-image-container"
            >
              <!-- Before Frame (User Portrait) -->
              <img 
                :src="resultLook.user_image_url" 
                alt="Original Pose" 
                referrerpolicy="no-referrer"
                class="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
              />
              <div class="absolute top-3 left-3 bg-black/85 backdrop-blur-sm px-2.5 py-1 rounded-full text-[8px] tracking-widest font-serif text-white uppercase font-bold select-none z-10">
                Original Pose
              </div>

              <!-- After Frame (AI Blended Result) -->
              <div 
                class="absolute inset-y-0 right-0 overflow-hidden text-clip"
                :style="{ left: `${sliderPos}%` }"
              >
                <img 
                  :src="resultLook.generated_image_url" 
                  alt="AI Try-On Result" 
                  referrerpolicy="no-referrer"
                  class="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
                  :style="resultImageStyles"
                />
                <div class="absolute top-3 right-3 bg-white text-black font-bold font-serif px-2.5 py-1 rounded-full text-[8px] tracking-widest uppercase select-none z-10 border border-[#E5E1DA]">
                  AI Fit Output
                </div>
              </div>

              <!-- Drag Line Handle -->
              <div 
                @mousedown="handleSliderMouseDown"
                @touchstart="handleSliderMouseDown"
                class="absolute inset-y-0 w-0.5 bg-white cursor-ew-resize flex items-center justify-center z-20"
                :style="{ left: `${sliderPos}%` }"
              >
                <div class="h-7 w-7 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-lg border border-[#E5E1DA] pointer-events-none">
                  <RefreshCw class="h-3 w-3 text-[#9D9689]" />
                </div>
              </div>
            </div>

            <!-- Left hand details panel -->
            <div class="md:col-span-5 space-y-6">
              <div>
                <span class="block text-[9px] font-mono uppercase tracking-widest text-[#9D9689] font-bold">Calculated Outfit</span>
                <h3 class="text-lg font-serif font-bold text-[#1A1A1A] mt-1 italic">{{ resultLook.outfit_title }}</h3>
                <p class="text-[9px] text-[#9D9689] font-mono mt-1 font-bold">Category Match: {{ resultLook.category_tried }}</p>
              </div>

              <div class="border-t border-[#E5E1DA] pt-6 space-y-2.5">
                <button
                  @click="handleSaveToProfile(resultLook)"
                  :disabled="isLookSaved"
                  :class="[
                    'w-full flex items-center justify-center space-x-1.5 rounded-full py-3 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer',
                    isLookSaved 
                      ? 'border border-[#E5E1DA] bg-[#F2F0EC]/80 text-[#9D9689]' 
                      : 'bg-black text-white hover:bg-neutral-800 shadow'
                  ]"
                  id="studio-btn-save-look"
                >
                  <Layers class="h-3.5 w-3.5" />
                  <span>{{ isLookSaved ? 'Saved to Lookbook' : 'Save to Lookbook' }}</span>
                </button>

                <a
                  :href="resultLook.generated_image_url"
                  target="_blank"
                  rel="noreferrer"
                  class="w-full flex items-center justify-center space-x-1.5 rounded-full border border-[#E5E1DA] bg-white py-3 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:bg-[#F2F0EC] transition-all cursor-pointer shadow-sm text-center"
                >
                  <Download class="h-3.5 w-3.5 text-[#9D9689]" />
                  <span>Download Image</span>
                </a>

                <button
                  @click="resetGeneration"
                  class="w-full flex items-center justify-center space-x-1.5 rounded-full border border-dashed border-[#E5E1DA] bg-white py-3 text-xs font-bold uppercase tracking-widest text-[#9D9689] hover:text-black hover:border-black transition-all cursor-pointer shadow-sm"
                >
                  <RefreshCcw class="h-3.5 w-3.5" />
                  <span>Generate Another Look</span>
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>

    <!-- 3. AI Stylist Recommendations Footer Row -->
    <div class="space-y-4 pt-8 border-t border-[#E5E1DA]" id="stylist-recommendations-footer">
      <div>
        <h2 class="text-xs font-serif font-bold uppercase tracking-widest text-[#1A1A1A]">3. Curated Stylist Recommendations</h2>
        <p class="text-[10px] text-[#9D9689] font-medium mt-0.5">Quickly select these expert-curated silhouettes to test combinations on your posture.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          v-for="rec in AI_STYLIZED_RECOMMENDATIONS" 
          :key="rec.id"
          @click="handleLoadRecommendation(rec.outfitIds)"
          class="rounded-2xl border border-[#E5E1DA] bg-white hover:border-black p-5 space-y-4 cursor-pointer transition-all hover:scale-[1.01] shadow-sm animate-fade-in"
          :id="`preset-rec-${rec.id}`"
        >
          <div class="flex gap-1.5">
            <template v-for="oId in rec.outfitIds" :key="oId">
              <div v-if="getOutfitDetails(oId)" class="h-10 w-8 overflow-hidden rounded bg-[#F2F0EC] border border-[#E5E1DA]">
                <img :src="getOutfitDetails(oId)?.image_url" referrerpolicy="no-referrer" alt="Mini Item" class="h-full w-full object-cover" />
              </div>
            </template>
          </div>
          <p class="text-xs text-[#1A1A1A] leading-relaxed font-serif italic">
            "{{ rec.styleNote }}"
          </p>
          <div class="text-[9px] font-serif uppercase tracking-wider flex items-center space-x-1 text-black font-bold">
            <Sparkles class="h-3 w-3 text-black" />
            <span>Compile Silhouette Set</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, defineEmits, onMounted, onUnmounted } from 'vue';
import { Sparkles, Wand2, RefreshCcw, Download, Layers, CheckCircle2, AlertCircle, RefreshCw, Compass } from 'lucide-vue-next';
import { Outfit, UserPhoto, GeneratedLook, SavedLook } from '../types';
import { SAMPLE_OUTFITS, AI_STYLIZED_RECOMMENDATIONS } from '../data';
import UploadZone from './UploadZone.vue';

const props = defineProps<{
  userPhotos: UserPhoto[];
  selectedGarments: Outfit[];
  savedLooks: SavedLook[];
}>();

const emit = defineEmits<{
  (e: 'uploadPhoto', base64: string): void;
  (e: 'selectPhoto', id: string): void;
  (e: 'clearGarments'): void;
  (e: 'selectGarmentToggle', outfit: Outfit): void;
  (e: 'saveLook', look: GeneratedLook): void;
}>();

const isGenerating = ref(false);
const generationStep = ref('');
const resultLook = ref<GeneratedLook | null>(null);
const errorText = ref<string | null>(null);
const sliderPos = ref(50);
const isDraggingSlider = ref(false);
const sliderContainerRef = ref<HTMLDivElement | null>(null);
const containerWidth = ref(380);

const updateWidth = () => {
  if (sliderContainerRef.value) {
    containerWidth.value = sliderContainerRef.value.getBoundingClientRect().width;
  }
};

onMounted(() => {
  updateWidth();
  window.addEventListener('resize', updateWidth);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateWidth);
});

const resultImageStyles = computed(() => {
  return {
    width: `${containerWidth.value}px`,
    left: `-${(sliderPos.value / 100) * containerWidth.value}px`,
    maxWidth: 'none'
  };
});

const activePhoto = computed(() => {
  return props.userPhotos.find(p => p.is_selected) || props.userPhotos[0] || null;
});

const isLookSaved = computed(() => {
  if (!resultLook.value) return false;
  return resultLook.value.is_saved || props.savedLooks.some(l => 
    l.generated_look?.outfit_id === resultLook.value?.outfit_id && 
    l.generated_look?.user_image_url === resultLook.value?.user_image_url
  );
});

const getOutfitDetails = (id: string) => {
  return SAMPLE_OUTFITS.find(o => o.id === id);
};

const handleSliderMove = (clientX: number) => {
  if (!sliderContainerRef.value) return;
  const rect = sliderContainerRef.value.getBoundingClientRect();
  const x = clientX - rect.left;
  const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
  sliderPos.value = percentage;
};

const handleSliderMouseDown = () => {
  isDraggingSlider.value = true;
};

const handleSliderMouseUp = () => {
  isDraggingSlider.value = false;
};

const handleSliderMouseMove = (e: MouseEvent) => {
  if (!isDraggingSlider.value) return;
  handleSliderMove(e.clientX);
};

const handleSliderTouchMove = (e: TouchEvent) => {
  if (e.touches.length > 0) {
    handleSliderMove(e.touches[0].clientX);
  }
};

const handleVirtualFitting = async () => {
  if (!activePhoto.value) {
    errorText.value = 'Please upload or select a base posture photo first.';
    return;
  }
  if (props.selectedGarments.length === 0) {
    errorText.value = 'Please select at least one clothing piece from the catalog below.';
    return;
  }

  isGenerating.value = true;
  resultLook.value = null;
  errorText.value = null;

  const steps = [
    'Configuring posture orientation guidelines...',
    'Isolating garment segmentation bounds...',
    'Stitching textile geometry onto pose coords...',
    'Synthesizing cloth flow texture diffusion...',
    'Decoding high-contrast couture resolution...',
  ];

  let stepIndex = 0;
  generationStep.value = steps[0];
  
  const interval = setInterval(() => {
    stepIndex++;
    if (stepIndex < steps.length) {
      generationStep.value = steps[stepIndex];
    }
  }, 700);

  try {
    const response = await fetch('/api/tryon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userPhotoUrl: activePhoto.value.url,
        selectedGarments: props.selectedGarments,
        garmentDescription: `A high quality fashion product: ${props.selectedGarments[0].title}. Styled premium.`
      }),
    });

    const data = await response.json();
    clearInterval(interval);

    if (!response.ok) {
      throw new Error(data.error || 'Virtual try-on generation failed');
    }

    resultLook.value = data.result;
    sliderPos.value = 50;
    setTimeout(updateWidth, 100);
  } catch (e: any) {
    console.error('Fitting error:', e);
    errorText.value = e.message || 'Connecting with Try-On model timed out. Please try again.';
  } finally {
    clearInterval(interval);
    isGenerating.value = false;
  }
};

const handleSaveToProfile = (look: GeneratedLook) => {
  emit('saveLook', look);
  if (resultLook.value) {
    resultLook.value.is_saved = true;
  }
};

const handleLoadRecommendation = (outfitIds: string[]) => {
  emit('clearGarments');
  outfitIds.forEach(id => {
    const garm = SAMPLE_OUTFITS.find(o => o.id === id);
    if (garm) {
      emit('selectGarmentToggle', garm);
    }
  });
};

const resetGeneration = () => {
  resultLook.value = null;
  emit('clearGarments');
};
</script>
