import { Image, Layers, Sparkles, Wand2, Trash2, CheckCircle2, Navigation, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { UserProfile, UserPhoto, SavedLook } from '../types';

interface DashboardProps {
  user: UserProfile;
  photos: UserPhoto[];
  savedLooks: SavedLook[];
  onSelectPhoto: (id: string) => void;
  onDeletePhoto: (id: string) => void;
  setView: (view: string) => void;
}

export default function Dashboard({
  user,
  photos,
  savedLooks,
  onSelectPhoto,
  onDeletePhoto,
  setView,
}: DashboardProps) {
  // Grab active selected photo if any
  const activePhoto = photos.find(p => p.is_selected) || photos[0] || null;

  return (
    <div className="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="dashboard-screen">
      
      {/* 1. Header Hero Panel */}
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-[#E5E1DA] pb-8">
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 overflow-hidden rounded-full border border-[#E5E1DA] bg-[#F2F0EC] shadow-sm">
            <img src={user.avatar} referrerPolicy="no-referrer" alt={user.name} className="h-full w-full object-cover" />
          </div>
          <div>
            <span className="block text-[8px] font-mono tracking-widest text-[#9D9689] uppercase font-bold">Curator Profile</span>
            <h1 className="text-xl sm:text-2xl font-serif font-black text-[#1A1A1A] uppercase tracking-tight mt-0.5">{user.name}</h1>
            <p className="text-[10px] text-[#9D9689] font-medium mt-0.5">Joined: {new Date(user.created_at).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={() => setView('studio')}
            className="flex-1 md:flex-none flex items-center justify-center space-x-2 rounded-full bg-black text-white px-6 py-3.5 text-xs font-serif font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all shadow-sm cursor-pointer"
            id="dash-btn-studio"
          >
            <Wand2 className="h-4 w-4" />
            <span>Launch Studio</span>
          </button>
          
          <button
            onClick={() => setView('catalog')}
            className="flex-1 md:flex-none flex items-center justify-center space-x-2 rounded-full border border-[#E5E1DA] bg-white px-6 py-3.5 text-xs font-serif font-bold text-black uppercase tracking-widest hover:bg-[#F2F0EC] transition-all cursor-pointer shadow-sm"
            id="dash-btn-wardrobe"
          >
            <span>Browse Outfits</span>
            <ArrowUpRight className="h-4 w-4 text-[#9D9689]" />
          </button>
        </div>
      </div>

      {/* 2. Micro Stats Board */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stat-cards-deck">
        <div className="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
          <span className="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase">Profile postures</span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-serif font-black text-[#1A1A1A]">{photos.length}</span>
            <Image className="h-4 w-4 text-[#9D9689]" />
          </div>
        </div>

        <div className="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
          <span className="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase">Saved lookbook</span>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-2xl font-serif font-black text-[#1A1A1A]">{savedLooks.length}</span>
            <Layers className="h-4 w-4 text-[#9D9689]" />
          </div>
        </div>

        <div className="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
          <span className="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase">Active Studio Outfit</span>
          <div className="text-xs truncate font-serif italic text-black font-semibold pt-1.5">
            {savedLooks.length > 0 ? savedLooks[0].generated_look?.outfit_title : 'No outfits selected'}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E5E1DA] bg-white p-5 space-y-2 shadow-sm">
          <span className="text-[9px] font-serif font-bold tracking-widest text-[#9D9689] uppercase font-semibold">Couture Engine</span>
          <div className="flex items-center space-x-1.5 pt-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-[#1A1A1A]">Cloud Native Live</span>
          </div>
        </div>
      </div>

      {/* 3. Main Row Partition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Part: Poses Upload Panel */}
        <div className="lg:col-span-6 space-y-4" id="dashboard-photos-box">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">Your Base Postures</h2>
            <button 
              onClick={() => setView('photos')} 
              className="text-xs text-black font-bold hover:underline decoration-neutral-300 underline-offset-4"
            >
              Configure Poses
            </button>
          </div>

          {photos.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#E5E1DA] bg-[#F2F0EC]/10 p-8 text-center space-y-3">
              <p className="text-xs text-[#9D9689] font-medium">You haven't uploaded any postures yet. Create one to enable AI testing.</p>
              <button
                onClick={() => setView('photos')}
                className="inline-flex rounded-full bg-black text-white font-serif font-bold uppercase tracking-widest text-[10px] px-4 py-2 hover:bg-neutral-800 transition-all cursor-pointer shadow-sm"
              >
                Upload Pose
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              {photos.map((photo) => (
                <div 
                  key={photo.id}
                  onClick={() => onSelectPhoto(photo.id)}
                  className={`group relative aspect-[3/4] overflow-hidden rounded-2xl border cursor-pointer bg-[#F2F0EC] transition-all ${
                    photo.is_selected 
                      ? 'border-black ring-1 ring-black scale-[1.02]' 
                      : 'border-[#E5E1DA] opacity-80 hover:opacity-100 hover:border-black'
                  }`}
                  id={`pose-frame-${photo.id}`}
                >
                  <img src={photo.url} referrerPolicy="no-referrer" alt="Pose" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  
                  {photo.is_selected && (
                    <div className="absolute top-2 left-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-white shadow">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </div>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePhoto(photo.id);
                    }}
                    className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded bg-black/85 text-white border border-neutral-800 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all"
                    title="Remove Photo"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Part: Saved looks snapshots */}
        <div className="lg:col-span-6 space-y-4" id="dashboard-recent-looks">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">Recently Saved Looks</h2>
            <button 
              onClick={() => setView('saved')} 
              className="text-xs text-black font-bold hover:underline decoration-neutral-300 underline-offset-4"
            >
              See all lookbooks
            </button>
          </div>

          {savedLooks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#E5E1DA] bg-[#F2F0EC]/10 p-8 text-center space-y-3">
              <p className="text-xs text-[#9D9689] font-medium">No recently saved looks. Combine outfits in the studio to generate photos!</p>
              <button
                onClick={() => setView('studio')}
                className="inline-flex rounded-full bg-black text-white font-serif font-bold uppercase tracking-widest text-[10px] px-4 py-2 hover:bg-neutral-800 transition-all cursor-pointer shadow-sm"
              >
                Go to Studio
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {savedLooks.slice(0, 2).map((look) => {
                const generated = look.generated_look;
                if (!generated) return null;
                return (
                  <div 
                    key={look.id}
                    onClick={() => setView('saved')}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5E1DA] bg-white hover:border-black transition-all cursor-pointer shadow-sm"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#F2F0EC]">
                      <img 
                        src={generated.generated_image_url} 
                        referrerPolicy="no-referrer"
                        alt={generated.outfit_title} 
                        className="h-full w-full object-cover transition-transform group-hover:scale-102"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-6">
                        <p className="truncate text-xs font-serif font-bold text-white italic">{generated.outfit_title}</p>
                        <p className="text-[9px] font-mono text-white/80 font-semibold uppercase tracking-wider mt-0.5">{generated.category_tried || 'VTON Fit'}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
