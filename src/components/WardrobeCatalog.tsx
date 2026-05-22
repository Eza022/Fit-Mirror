import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Heart, Sparkles, Filter, Library, Grid, X } from 'lucide-react';
import { Outfit, OutfitCategory } from '../types';
import { SAMPLE_OUTFITS } from '../data';
import OutfitCard from './OutfitCard';

interface WardrobeCatalogProps {
  selectedOutfits: Outfit[];
  favorites: string[];
  onSelectToggle: (outfit: Outfit) => void;
  onFavoriteToggle: (id: string) => void;
  onDirectTryOn: (outfit: Outfit) => void;
}

const CATEGORIES: (OutfitCategory | 'All')[] = ['All', 'Tops', 'Bottoms', 'Dresses', 'Shoes', 'Accessories'];
const GENDERS = ['All', 'Women', 'Men', 'Unisex'];

export default function WardrobeCatalog({
  selectedOutfits,
  favorites,
  onSelectToggle,
  onFavoriteToggle,
  onDirectTryOn,
}: WardrobeCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<OutfitCategory | 'All'>('All');
  const [activeGender, setActiveGender] = useState<string>('All');
  const [selectedStyleTag, setSelectedStyleTag] = useState<string | null>(null);

  // All unique style tags
  const allStyleTags = useMemo(() => {
    const tags = new Set<string>();
    SAMPLE_OUTFITS.forEach(o => o.tags.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, []);

  // Filtered array of outfits
  const filteredOutfits = useMemo(() => {
    return SAMPLE_OUTFITS.filter((item) => {
      // 1. Category search
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      
      // 2. Gender search
      if (activeGender !== 'All' && item.gender && item.gender !== activeGender && item.gender !== 'Unisex') return false;

      // 3. Style tag filter
      if (selectedStyleTag && !item.tags.includes(selectedStyleTag)) return false;

      // 4. Search text Box index matches
      if (searchTerm) {
        const query = searchTerm.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesBrand = item.brand?.toLowerCase().includes(query);
        const matchesTag = item.tags.some(t => t.toLowerCase().includes(query));
        return matchesTitle || matchesBrand || matchesTag;
      }

      return true;
    });
  }, [searchTerm, activeCategory, activeGender, selectedStyleTag]);

  const clearFilters = () => {
    setSearchTerm('');
    setActiveCategory('All');
    setActiveGender('All');
    setSelectedStyleTag(null);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="catalog-screen">
      
      {/* Search and Heading Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-[#E5E1DA] pb-6">
        <div className="space-y-1.5 text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A] flex items-center justify-center md:justify-start gap-2">
            <Library className="h-6 w-6 text-[#9D9689]" />
            <span>Curated <span className="italic text-[#9D9689]">Wardrobe</span></span>
          </h1>
          <p className="text-xs text-[#9D9689] font-medium max-w-md">
            Browse our high-fashion couture components. Select pieces to mix and match inside the virtual fitting room.
          </p>
        </div>

        {/* Global Search Bar */}
        <div className="relative w-full md:w-80">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[#9D9689]">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search wool blazers, brand names..."
            className="w-full rounded-full border border-[#E5E1DA] bg-white p-3.5 pl-9 text-xs text-[#1A1A1A] placeholder-[#9D9689]/70 focus:border-black focus:ring-1 focus:ring-black focus:outline-none shadow-sm font-sans"
            id="catalog-search-input"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#9D9689] hover:text-black"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Categories Horizontal Banner */}
      <div className="flex flex-col gap-4">
        {/* Category Toggles */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none" id="catalog-category-scroller">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                activeCategory === cat
                  ? 'bg-black text-white border-black scale-[1.02] shadow-sm'
                  : 'text-[#9D9689] border-[#E5E1DA] bg-white hover:text-black hover:border-black shadow-sm'
              }`}
            >
              <span className="font-serif">{cat}</span>
            </button>
          ))}
        </div>

        {/* Sub-Filters Option Ribbon */}
        <div className="flex flex-wrap gap-2.5 items-center justify-between bg-white border border-[#E5E1DA] rounded-2xl p-4 text-xs shadow-sm">
          
          <div className="flex flex-wrap gap-4 items-center">
            {/* Gender Subtoggles */}
            <div className="flex items-center space-x-1 border-r border-[#E5E1DA] pr-4 mr-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#9D9689] mr-2 font-bold">Gender:</span>
              {GENDERS.map((g) => (
                <button
                  key={g}
                  onClick={() => setActiveGender(g)}
                  className={`px-2.5 py-1 rounded-full text-[9px] uppercase font-mono tracking-wider transition-all ${
                    activeGender === g ? 'bg-[#F2F0EC] text-black font-bold' : 'text-[#9D9689] hover:text-black'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Selected Style Tags */}
            <div className="flex items-center space-x-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#9D9689] font-bold">Tag:</span>
              <div className="flex gap-1 overflow-x-auto max-w-[200px] sm:max-w-xs scrollbar-none">
                {allStyleTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedStyleTag(selectedStyleTag === tag ? null : tag)}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-mono leading-none border transition-all ${
                      selectedStyleTag === tag
                        ? 'bg-black text-white border-black font-bold'
                        : 'text-[#9D9689] border-[#E5E1DA] bg-[#F9F8F6]/40 hover:text-black hover:border-black'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reset Action */}
          {(searchTerm || activeCategory !== 'All' || activeGender !== 'All' || selectedStyleTag) && (
            <button
              onClick={clearFilters}
              className="text-[10px] font-mono uppercase tracking-widest text-black hover:text-red-600 underline decoration-[#E5E1DA] hover:decoration-red-300 underline-offset-4 cursor-pointer"
            >
              Reset Filters
            </button>
          )}

        </div>
      </div>

      {/* Outfit Grid Result Display */}
      {filteredOutfits.length === 0 ? (
        <div className="py-12" id="catalog-empty-layout">
          <div className="text-center rounded-3xl border border-[#E5E1DA] p-12 bg-white max-w-sm mx-auto space-y-4 shadow-sm">
            <SlidersHorizontal className="h-8 w-8 text-[#9D9689] mx-auto" />
            <h3 className="text-base font-serif font-bold text-[#1A1A1A]">No Apparel Matches</h3>
            <p className="text-xs text-[#9D9689] font-medium leading-relaxed">
              We couldn't locate any clothes representing your current filter combination. Try clearing your queries to start fresh.
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex rounded-full bg-black text-white px-5 py-2 text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6" id="catalog-outfit-grid-deck">
          {filteredOutfits.map((outfit) => {
            const isSelected = selectedOutfits.some((o) => o.id === outfit.id);
            const isFav = favorites.includes(outfit.id);

            return (
              <OutfitCard
                key={outfit.id}
                outfit={outfit}
                isSelected={isSelected}
                isFavorite={isFav}
                onSelectToggle={() => onSelectToggle(outfit)}
                onFavoriteToggle={(e) => {
                  e.stopPropagation();
                  onFavoriteToggle(outfit.id);
                }}
                onDirectTryOn={(e) => {
                  e.stopPropagation();
                  onDirectTryOn(outfit);
                }}
              />
            );
          })}
        </div>
      )}

      {/* Selected Items Dashboard Drawer */}
      {selectedOutfits.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-black text-white border border-[#E5E1DA]/20 rounded-full px-6 py-4 shadow-xl flex items-center justify-between gap-6 max-w-lg w-[90%] transition-transform animate-bounce-short">
          <div>
            <span className="block text-[8px] font-mono uppercase tracking-widest text-[#9D9689] font-bold">Fitting Sandbox</span>
            <span className="text-xs font-serif font-bold text-white">
              {selectedOutfits.length} item{selectedOutfits.length > 1 ? 's' : ''} selected for fitting
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onSelectToggle(selectedOutfits[0])} // Clear selections sequentially
              className="px-3.5 py-1.5 rounded-full border border-white/20 hover:border-white font-mono text-[9px] uppercase tracking-wider text-white hover:bg-white/10"
            >
              Clear
            </button>
            <button
              onClick={() => onDirectTryOn(selectedOutfits[0])}
              className="flex items-center space-x-1.5 px-5 py-1.5 rounded-full bg-white text-black hover:bg-neutral-100 text-xs font-bold uppercase tracking-wider cursor-pointer shadow"
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-black" />
              <span>Try On Now</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
