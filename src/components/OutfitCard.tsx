import { MouseEvent } from 'react';
import { Heart, Plus, Check, Sparkles } from 'lucide-react';
import { Outfit } from '../types';

interface OutfitCardProps {
  key?: any;
  outfit: Outfit;
  isSelected: boolean;
  isFavorite: boolean;
  onSelectToggle: () => void;
  onFavoriteToggle: (e: any) => void;
  onDirectTryOn: (e: any) => void;
}

export default function OutfitCard({
  outfit,
  isSelected,
  isFavorite,
  onSelectToggle,
  onFavoriteToggle,
  onDirectTryOn,
}: OutfitCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Tops':
        return 'bg-white text-black border-[#E5E1DA] shadow-sm';
      case 'Bottoms':
        return 'bg-white text-black border-[#E5E1DA] shadow-sm';
      case 'Dresses':
        return 'bg-white text-black border-black/30 shadow-sm';
      case 'Shoes':
        return 'bg-white text-black border-[#E5E1DA] shadow-sm';
      default:
        return 'bg-white text-black border-[#E5E1DA]';
    }
  };

  return (
    <div
      onClick={onSelectToggle}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'border-black bg-white ring-1 ring-black scale-[1.01] shadow-md'
          : 'border-[#E5E1DA] bg-white hover:border-black hover:shadow-sm'
      }`}
      id={`outfit-card-${outfit.id}`}
    >
      {/* Visual Product Box */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2F0EC]">
        <img
          src={outfit.image_url}
          alt={outfit.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-103"
        />

        {/* Absolute Gradients & Badges */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3.5 bg-gradient-to-b from-black/20 via-transparent to-transparent">
          {/* Category Pill */}
          <span className={`rounded px-2.5 py-0.5 text-[9px] uppercase tracking-wider font-bold font-serif backdrop-blur-sm border ${getCategoryColor(outfit.category)}`}>
            {outfit.category}
          </span>

          <div className="flex items-center space-x-1.5">
            {/* Direct Try-On Fast Bubble */}
            <button
              onClick={onDirectTryOn}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E1DA] bg-white text-black opacity-0 group-hover:opacity-100 hover:bg-black hover:text-white hover:border-black hover:scale-105 transition-all shadow-sm"
              title="Instant Try-On"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </button>

            {/* Favorite Heart Tag */}
            <button
              onClick={onFavoriteToggle}
              className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition-all hover:scale-110 ${
                isFavorite
                  ? 'bg-red-50 text-red-600 border-red-200'
                  : 'bg-white text-[#9D9689] border-[#E5E1DA] hover:text-red-600 hover:border-red-200 hover:bg-red-50'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Selected Accent Checkbox Icon */}
        {isSelected && (
          <div className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-black text-white shadow-md">
            <Check className="h-3.5 w-3.5 stroke-[3]" />
          </div>
        )}

        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1 max-w-[70%]" id="style-tags-container">
          {outfit.gender && (
            <span className="rounded bg-black/80 px-1.5 py-0.5 text-[8px] font-mono tracking-widest text-white uppercase font-bold">
              {outfit.gender}
            </span>
          )}
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-4 space-y-1.5 bg-white">
        <div>
          {outfit.brand && (
            <span className="block text-[9px] font-serif uppercase tracking-widest text-[#9D9689] font-bold">
              {outfit.brand}
            </span>
          )}
          <h4 className="mt-0.5 text-xs font-bold font-sans tracking-wide text-[#1A1A1A] line-clamp-1 group-hover:text-black transition-colors">
            {outfit.title}
          </h4>
        </div>

        {outfit.description && (
          <p className="text-[10px] text-[#9D9689] line-clamp-2 leading-normal">
            {outfit.description}
          </p>
        )}

        {/* Style Tag Ribbons */}
        <div className="pt-1 select-none flex flex-wrap gap-1">
          {outfit.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="rounded-full bg-[#F2F0EC]/80 border border-[#E5E1DA]/40 px-2 py-0.5 text-[9px] text-[#9D9689] font-mono"
            >
              #{tag.toLowerCase()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
