<template>
  <div class="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="catalog-screen">
    
    <!-- Search and Heading Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-[#E5E1DA] pb-6">
      <div class="space-y-1.5 text-center md:text-left">
        <h1 class="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A] flex items-center justify-center md:justify-start gap-2">
          <Library class="h-6 w-6 text-[#9D9689]" />
          <span>Curated <span class="italic text-[#9D9689]">Wardrobe</span></span>
        </h1>
        <p class="text-xs text-[#9D9689] font-medium max-w-md">
          Browse our high-fashion couture components. Select pieces to mix and match inside the virtual fitting room.
        </p>
      </div>

      <!-- Global Search Bar -->
      <div class="relative w-full md:w-80">
        <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[#9D9689]">
          <Search class="h-4 w-4" />
        </div>
        <input
          type="text"
          v-model="searchTerm"
          placeholder="Search wool blazers, brand names..."
          class="w-full rounded-full border border-[#E5E1DA] bg-white p-3.5 pl-9 text-xs text-[#1A1A1A] placeholder-[#9D9689]/70 focus:border-black focus:ring-1 focus:ring-black focus:outline-none shadow-sm font-sans"
          id="catalog-search-input"
        />
        <button 
          v-if="searchTerm"
          @click="searchTerm = ''"
          class="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#9D9689] hover:text-black"
        >
          <X class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <!-- Categories Horizontal Banner -->
    <div class="flex flex-col gap-4">
      <!-- Category Toggles -->
      <div class="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none" id="catalog-category-scroller">
        <button
          v-for="cat in CATEGORIES"
          :key="cat"
          @click="activeCategory = cat"
          :class="[
            'px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all',
            activeCategory === cat
              ? 'bg-black text-white border-black scale-[1.02] shadow-sm'
              : 'text-[#9D9689] border-[#E5E1DA] bg-white hover:text-black hover:border-black shadow-sm'
          ]"
        >
          <span class="font-serif">{{ cat }}</span>
        </button>
      </div>

      <!-- Sub-Filters Option Ribbon -->
      <div class="flex flex-wrap gap-2.5 items-center justify-between bg-white border border-[#E5E1DA] rounded-2xl p-4 text-xs shadow-sm">
        
        <div class="flex flex-wrap gap-4 items-center">
          <!-- Gender Subtoggles -->
          <div class="flex items-center space-x-1 border-r border-[#E5E1DA] pr-4 mr-1">
            <span class="text-[10px] font-mono uppercase tracking-wider text-[#9D9689] mr-2 font-bold">Gender:</span>
            <button
              v-for="g in GENDERS"
              :key="g"
              @click="activeGender = g"
              :class="[
                'px-2.5 py-1 rounded-full text-[9px] uppercase font-mono tracking-wider transition-all',
                activeGender === g ? 'bg-[#F2F0EC] text-black font-bold' : 'text-[#9D9689] hover:text-black'
              ]"
            >
              {{ g }}
            </button>
          </div>

          <!-- Selected Style Tags -->
          <div class="flex items-center space-x-1.5">
            <span class="text-[10px] font-mono uppercase tracking-wider text-[#9D9689] font-bold">Tag:</span>
            <div class="flex gap-1 overflow-x-auto max-w-[200px] sm:max-w-xs scrollbar-none">
              <button
                v-for="tag in allStyleTags"
                :key="tag"
                @click="toggleStyleTag(tag)"
                :class="[
                  'px-2 py-0.5 rounded-full text-[9px] font-mono leading-none border transition-all',
                  selectedStyleTag === tag
                    ? 'bg-black text-white border-black font-bold'
                    : 'text-[#9D9689] border-[#E5E1DA] bg-[#F9F8F6]/40 hover:text-black hover:border-black'
                ]"
              >
                #{{ tag }}
              </button>
            </div>
          </div>
        </div>

        <!-- Reset Action -->
        <button
          v-if="searchTerm || activeCategory !== 'All' || activeGender !== 'All' || selectedStyleTag"
          @click="clearFilters"
          class="text-[10px] font-mono uppercase tracking-widest text-black hover:text-red-600 underline decoration-[#E5E1DA] hover:decoration-red-300 underline-offset-4 cursor-pointer"
        >
          Reset Filters
        </button>

      </div>
    </div>

    <!-- Outfit Grid Result Display -->
    <div v-if="filteredOutfits.length === 0" class="py-12" id="catalog-empty-layout">
      <div class="text-center rounded-3xl border border-[#E5E1DA] p-12 bg-white max-w-sm mx-auto space-y-4 shadow-sm">
        <SlidersHorizontal class="h-8 w-8 text-[#9D9689] mx-auto" />
        <h3 class="text-base font-serif font-bold text-[#1A1A1A]">No Apparel Matches</h3>
        <p class="text-xs text-[#9D9689] font-medium leading-relaxed">
          We couldn't locate any clothes representing your current filter combination. Try clearing your queries to start fresh.
        </p>
        <button
          @click="clearFilters"
          class="inline-flex rounded-full bg-black text-white px-5 py-2 text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-all cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    </div>
    
    <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6" id="catalog-outfit-grid-deck">
      <OutfitCard
        v-for="outfit in filteredOutfits"
        :key="outfit.id"
        :outfit="outfit"
        :is-selected="isSelected(outfit.id)"
        :is-favorite="isFav(outfit.id)"
        @select-toggle="$emit('selectToggle', outfit)"
        @favorite-toggle="$emit('favoriteToggle', outfit.id)"
        @direct-try-on="$emit('directTryOn', outfit)"
      />
    </div>

    <!-- Selected Items Dashboard Drawer -->
    <div v-if="selectedOutfits.length > 0" class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-black text-white border border-[#E5E1DA]/20 rounded-full px-6 py-4 shadow-xl flex items-center justify-between gap-6 max-w-lg w-[90%] transition-transform">
      <div>
        <span class="block text-[8px] font-mono uppercase tracking-widest text-[#9D9689] font-bold">Fitting Sandbox</span>
        <span class="text-xs font-serif font-bold text-white">
          {{ selectedOutfits.length }} item{{ selectedOutfits.length > 1 ? 's' : '' }} selected for fitting
        </span>
      </div>

      <div class="flex gap-2">
        <button
          @click="$emit('clearGarments')"
          class="px-3.5 py-1.5 rounded-full border border-white/20 hover:border-white font-mono text-[9px] uppercase tracking-wider text-white hover:bg-white/10"
        >
          Clear
        </button>
        <button
          @click="$emit('directTryOn', selectedOutfits[0])"
          class="flex items-center space-x-1.5 px-5 py-1.5 rounded-full bg-white text-black hover:bg-neutral-100 text-xs font-bold uppercase tracking-wider cursor-pointer shadow"
        >
          <Sparkles class="h-3.5 w-3.5 animate-pulse text-black" />
          <span>Try On Now</span>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, defineEmits } from 'vue';
import { Search, SlidersHorizontal, Sparkles, Library, X } from 'lucide-vue-next';
import { Outfit, OutfitCategory } from '../types';
import { SAMPLE_OUTFITS } from '../data';
import OutfitCard from './OutfitCard.vue';

const props = defineProps<{
  selectedOutfits: Outfit[];
  favorites: string[];
}>();

defineEmits<{
  (e: 'selectToggle', outfit: Outfit): void;
  (e: 'favoriteToggle', id: string): void;
  (e: 'directTryOn', outfit: Outfit): void;
  (e: 'clearGarments'): void;
}>();

const searchTerm = ref('');
const activeCategory = ref<OutfitCategory | 'All'>('All');
const activeGender = ref('All');
const selectedStyleTag = ref<string | null>(null);

const CATEGORIES: (OutfitCategory | 'All')[] = ['All', 'Tops', 'Bottoms', 'Dresses', 'Shoes', 'Accessories'];
const GENDERS = ['All', 'Women', 'Men', 'Unisex'];

// Extract unique style tags
const allStyleTags = computed(() => {
  const tags = new Set<string>();
  SAMPLE_OUTFITS.forEach(o => o.tags.forEach(t => tags.add(t)));
  return Array.from(tags);
});

// Computed filtering of outfits
const filteredOutfits = computed(() => {
  return SAMPLE_OUTFITS.filter((item) => {
    if (activeCategory.value !== 'All' && item.category !== activeCategory.value) return false;
    
    if (activeGender.value !== 'All' && item.gender && item.gender !== activeGender.value && item.gender !== 'Unisex') return false;

    if (selectedStyleTag.value && !item.tags.includes(selectedStyleTag.value)) return false;

    if (searchTerm.value) {
      const query = searchTerm.value.toLowerCase();
      const matchesTitle = item.title.toLowerCase().includes(query);
      const matchesBrand = item.brand?.toLowerCase().includes(query);
      const matchesTag = item.tags.some(t => t.toLowerCase().includes(query));
      return matchesTitle || matchesBrand || matchesTag;
    }

    return true;
  });
});

const isSelected = (id: string) => {
  return props.selectedOutfits.some(o => o.id === id);
};

const isFav = (id: string) => {
  return props.favorites.includes(id);
};

const toggleStyleTag = (tag: string) => {
  if (selectedStyleTag.value === tag) {
    selectedStyleTag.value = null;
  } else {
    selectedStyleTag.value = tag;
  }
};

const clearFilters = () => {
  searchTerm.value = '';
  activeCategory.value = 'All';
  activeGender.value = 'All';
  selectedStyleTag.value = null;
};
</script>
