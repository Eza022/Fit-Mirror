<template>
  <div class="space-y-24 pb-20 overflow-hidden bg-[#F9F8F6] text-[#1A1A1A]" id="landing-screen">
    
    <!-- 1. Hero Section -->
    <section class="relative px-4 pt-16 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="hero-section">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <!-- Hero Left Content -->
        <div class="lg:col-span-6 space-y-6 text-center lg:text-left">
          <div class="inline-flex items-center space-x-2 rounded-full border border-[#E5E1DA] bg-white px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#9D9689] font-serif font-bold shadow-sm">
            <Sparkles class="h-3 w-3 text-black animate-pulse" />
            <span>Next-Generation AI Couture</span>
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-none text-[#1A1A1A]">
            Wear the Future.<br />
            <span class="italic text-[#9D9689] font-light">
              Instantly.
            </span>
          </h1>

          <p class="max-w-xl mx-auto lg:mx-0 text-xs sm:text-sm text-[#9D9689] leading-relaxed font-sans font-medium">
            Create highly realistic, cinematic AI virtual try-ons using state-of-the-art clothing transfer models. Upload a simple posture photo, browse high-fashion pieces, and blend them into stunning personalized lookbooks.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-3">
            <button
              @click="$emit('setView', 'studio')"
              class="flex items-center justify-center space-x-2.5 rounded-full bg-black text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-95 transition-all shadow-md cursor-pointer"
              id="btn-hero-cta-main"
            >
              <span>Launch Studio</span>
              <ArrowRight class="h-4 w-4" />
            </button>
            
            <button
              @click="$emit('setView', 'catalog')"
              class="flex items-center justify-center space-x-2 rounded-full border border-[#E5E1DA] bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:bg-[#F2F0EC]/55 transition-all cursor-pointer shadow-sm"
              id="btn-hero-cta-secondary"
            >
              <span>Browse Catalog</span>
            </button>
          </div>

          <!-- Micro Stats -->
          <div class="grid grid-cols-3 gap-6 pt-8 border-t border-[#E5E1DA] max-w-md mx-auto lg:mx-0">
            <div>
              <span class="block text-xl font-serif italic font-bold text-[#1A1A1A]">99.4%</span>
              <span class="block text-[9px] uppercase font-serif tracking-widest text-[#9D9689] font-bold">Model accuracy</span>
            </div>
            <div>
              <span class="block text-xl font-serif italic font-bold text-[#1A1A1A]">&lt; 4s</span>
              <span class="block text-[9px] uppercase font-serif tracking-widest text-[#9D9689] font-bold">Try-On Speed</span>
            </div>
            <div>
              <span class="block text-xl font-serif italic font-bold text-[#1A1A1A]">20k+</span>
              <span class="block text-[9px] uppercase font-serif tracking-widest text-[#9D9689] font-bold">Style Combos</span>
            </div>
          </div>
        </div>

        <!-- Hero Right: Interactive Try-On Demonstration Applet (Before / After Slider) -->
        <div class="lg:col-span-6 flex flex-col items-center" id="hero-demo-widget">
          <div class="w-full max-w-sm space-y-4">
            <div aria-label="Interactive Demo Slider Header" class="bg-white border border-[#E5E1DA] rounded-3xl p-5 space-y-3 shadow-md">
              <span class="block text-center text-[10px] font-mono tracking-wider text-[#9D9689] font-bold uppercase">
                Drag slider to verify studio render:
              </span>
              
              <!-- Before/After Container -->
              <div 
                ref="containerRef"
                @mousemove="handleMouseMove"
                @mouseup="handleMouseUp"
                @mouseleave="handleMouseUp"
                @touchmove="handleTouchMove"
                class="before-after-slider relative aspect-[3/4] w-full rounded-2xl bg-[#F2F0EC] overflow-hidden cursor-ew-resize border border-[#E5E1DA] shadow-sm select-none"
                id="before-after-interactive-trigger"
              >
                <!-- Before Frame (User Portrait) -->
                <img 
                  :src="activePreset.user_image" 
                  alt="Pose Before" 
                  referrerpolicy="no-referrer"
                  class="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
                />
                <div class="absolute top-3 left-3 bg-black/80 backdrop-blur-sm px-2.5 py-1 rounded text-[8px] tracking-widest font-serif text-white uppercase font-bold select-none">
                  Standard Frame
                </div>

                <!-- After Frame (AI Blended Result) -->
                <div 
                  class="absolute inset-y-0 right-0 overflow-hidden"
                  :style="{ left: `${sliderPosition}%` }"
                >
                  <img 
                    :src="activePreset.result_image" 
                    alt="Look After" 
                    referrerpolicy="no-referrer"
                    class="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
                    :style="imageStyles"
                  />
                  <div class="absolute top-3 right-3 bg-white text-black font-bold font-serif px-2.5 py-1 rounded text-[8px] tracking-widest uppercase select-none">
                    Studio Output
                  </div>
                </div>

                <!-- Drag Line Handle -->
                <div 
                  @mousedown="handleMouseDown"
                  @touchstart="handleMouseDown"
                  class="absolute inset-y-0 w-0.5 bg-white cursor-ew-resize flex items-center justify-center"
                  :style="{ left: `${sliderPosition}%` }"
                >
                  <div class="h-7 w-7 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-lg border border-[#E5E1DA] pointer-events-none">
                    <RefreshCw class="h-3 w-3 text-[#9D9689]" />
                  </div>
                </div>
              </div>

              <div class="flex justify-center gap-2">
                <button
                  v-for="(preset, index) in EXAMPLE_TRY_ON_PREVIEWS"
                  :key="preset.id"
                  @click="chooseActivePreset(index)"
                  :class="[
                    'h-11 w-11 rounded-xl overflow-hidden border transition-all',
                    activePresetIndex === index ? 'border-black scale-105 ring-1 ring-black' : 'border-[#E5E1DA] bg-[#F2F0EC]'
                  ]"
                >
                  <img :src="preset.clothing_image" referrerpolicy="no-referrer" class="h-full w-full object-cover" alt="item" />
                </button>
              </div>

              <div class="text-center pt-2 border-t border-[#E5E1DA]">
                <p class="text-[11px] text-[#9D9689] font-medium font-serif">
                  Silhouette: <span class="text-black font-bold italic">{{ activePreset.title }}</span> ({{ activePreset.category }})
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 2. Feature highlights -->
    <section class="bg-white py-20 px-4 md:px-8 border-y border-[#E5E1DA]" id="feature-highlights">
      <div class="max-w-7xl mx-auto space-y-16">
        <div class="text-center space-y-3">
          <h2 class="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#1A1A1A]">The Couture Suite</h2>
          <p class="text-xs sm:text-sm text-[#9D9689] max-w-lg mx-auto leading-relaxed font-medium">
            Designed dynamically for high-fashion innovators. FitMirror offers immediate virtual fittings backed by high-fidelity modeling.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="rounded-3xl border border-[#E5E1DA] bg-[#F9F8F6]/30 p-8 space-y-4 hover:border-black transition-all">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
              <Wand2 class="h-5 w-5" />
            </div>
            <h3 class="text-lg font-serif font-bold text-[#1A1A1A]">AI Diffusion Engine</h3>
            <p class="text-xs text-[#9D9689] leading-relaxed font-medium">
              Utilize standard virtual try-on models (such as IDM-VTON) engineered to carefully respect fabric flow, pattern scale, shadows, and natural postures.
            </p>
          </div>

          <div class="rounded-3xl border border-[#E5E1DA] bg-[#F9F8F6]/30 p-8 space-y-4 hover:border-black transition-all">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
              <Shirt class="h-5 w-5" />
            </div>
            <h3 class="text-lg font-serif font-bold text-[#1A1A1A]">Mix & Match Sandbox</h3>
            <p class="text-xs text-[#9D9689] leading-relaxed font-medium">
              Isolate clothing layers or select complete dress items. Combine pieces, pair accessories, and assemble custom lookbooks in seconds.
            </p>
          </div>

          <div class="rounded-3xl border border-[#E5E1DA] bg-[#F9F8F6]/30 p-8 space-y-4 hover:border-black transition-all">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
              <ShieldCheck class="h-5 w-5" />
            </div>
            <h3 class="text-lg font-serif font-bold text-[#1A1A1A]">Safe & Encrypted</h3>
            <p class="text-xs text-[#9D9689] leading-relaxed font-medium">
              Photographs are secured and loaded temporarily within server buffers or direct encrypted storage. We respect identity and privacy strictly.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Steps Block -->
    <section class="px-4 max-w-7xl mx-auto space-y-16" id="studio-quickstart-guide">
      <div class="text-center space-y-3">
        <span class="text-[10px] uppercase font-serif tracking-[0.25em] text-[#9D9689] font-bold">Standard Protocol</span>
        <h2 class="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A]">Try-On Session in 3 Paces</h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-10 relative">
        <div class="relative space-y-4 p-4 border-l-2 border-[#E5E1DA] pl-6 hover:border-black transition-colors">
          <span class="text-6xl font-serif italic font-extrabold text-[#E5E1DA] block">01</span>
          <h3 class="text-base font-serif font-bold text-[#1A1A1A]">Set Base Pose</h3>
          <p class="text-xs text-[#9D9689] leading-relaxed font-medium">
            Upload a standing photo or choose one of our high-quality pre-modeled profiles to establish body posture in seconds.
          </p>
        </div>

        <div class="relative space-y-4 p-4 border-l-2 border-[#E5E1DA] pl-6 hover:border-black transition-colors">
          <span class="text-6xl font-serif italic font-extrabold text-[#E5E1DA] block">02</span>
          <h3 class="text-base font-serif font-bold text-[#1A1A1A]">Select Wardrobe</h3>
          <p class="text-xs text-[#9D9689] leading-relaxed font-medium">
            Browse Tops, Bottoms, Dresses, Shoes, or Accessories and choose the items you desire to test fit instantly.
          </p>
        </div>

        <div class="relative space-y-4 p-4 border-l-2 border-[#E5E1DA] pl-6 hover:border-black transition-colors">
          <span class="text-6xl font-serif italic font-extrabold text-[#E5E1DA] block">03</span>
          <h3 class="text-base font-serif font-bold text-[#1A1A1A]">Ignite Diffusion</h3>
          <p class="text-xs text-[#9D9689] leading-relaxed font-medium">
            Trigger virtual try-on models to stitch the garment onto your posture. Compare, share, or download the output immediately.
          </p>
        </div>
      </div>
    </section>

    <!-- 4. Ready CTA -->
    <section class="px-4 max-w-4xl mx-auto text-center" id="ready-cta-card">
      <div class="rounded-[32px] border border-[#E5E1DA] bg-white p-10 sm:p-14 space-y-8 shadow-md relative overflow-hidden">
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-[#F2F0EC] blur-3xl pointer-events-none" />
        
        <h2 class="text-3xl sm:text-4xl font-serif font-black uppercase text-[#1A1A1A] relative z-10">Re-imagine Your Wardrobe</h2>
        <p class="text-xs sm:text-sm text-[#9D9689] max-w-md mx-auto leading-relaxed font-medium relative z-10">
          Explore the try-on studio to upload custom posture poses, bookmark favorites, and compile stunning generated outfit lookbooks.
        </p>

        <button
          @click="$emit('setView', 'studio')"
          class="inline-flex items-center space-x-2 rounded-full bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer shadow-md relative z-10"
          id="btn-landing-cta-bottom"
        >
          <span>Launch Try-On Studio</span>
          <ArrowRight class="h-3.5 w-3.5 text-white" />
        </button>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Sparkles, ArrowRight, ShieldCheck, Wand2, Shirt, RefreshCw } from 'lucide-vue-next';
import { EXAMPLE_TRY_ON_PREVIEWS } from '../data';

defineProps<{
  user: any;
}>();

defineEmits<{
  (e: 'setView', view: string): void;
}>();

const sliderPosition = ref(50);
const isDragging = ref(false);
const containerRef = ref<HTMLDivElement | null>(null);
const activePresetIndex = ref(0);

const activePreset = computed(() => EXAMPLE_TRY_ON_PREVIEWS[activePresetIndex.value]);

const containerWidth = ref(380);

const updateWidth = () => {
  if (containerRef.value) {
    containerWidth.value = containerRef.value.getBoundingClientRect().width;
  }
};

onMounted(() => {
  updateWidth();
  window.addEventListener('resize', updateWidth);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateWidth);
});

const imageStyles = computed(() => {
  return {
    width: `${containerWidth.value}px`,
    left: `-${(sliderPosition.value / 100) * containerWidth.value}px`,
    maxWidth: 'none'
  };
});

const handleMove = (clientX: number) => {
  if (!containerRef.value) return;
  const rect = containerRef.value.getBoundingClientRect();
  const x = clientX - rect.left;
  const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
  sliderPosition.value = percentage;
};

const handleMouseDown = () => {
  isDragging.value = true;
};

const handleMouseUp = () => {
  isDragging.value = false;
};

const handleMouseMove = (e: MouseEvent) => {
  if (!isDragging.value) return;
  handleMove(e.clientX);
};

const handleTouchMove = (e: TouchEvent) => {
  if (e.touches.length > 0) {
    handleMove(e.touches[0].clientX);
  }
};

const chooseActivePreset = (index: number) => {
  activePresetIndex.value = index;
  sliderPosition.value = 50;
  setTimeout(updateWidth, 50); // Make sure bounds calculation updates
};
</script>
