import { useState, useRef, MouseEvent, TouchEvent } from 'react';
import { Layers, Trash2, Download, Share2, Eye, EyeOff, LayoutTemplate, HelpCircle, Sparkles, RefreshCw } from 'lucide-react';
import { SavedLook, GeneratedLook } from '../types';

interface SavedLooksPanelProps {
  savedLooks: SavedLook[];
  onDeleteLook: (id: string) => void;
}

export default function SavedLooksPanel({ savedLooks, onDeleteLook }: SavedLooksPanelProps) {
  const [activeLookId, setActiveLookId] = useState<string | null>(null);
  const [sliderPositions, setSliderPositions] = useState<Record<string, number>>({});
  const isDragging = useRef<boolean>(false);
  const containerRefs = useRef<Record<string, HTMLDivElement | null>>({});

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
      // Fallback open url in new tab if cors is strict
      window.open(look.generated_image_url, '_blank');
    }
  };

  const handleShare = (look: GeneratedLook) => {
    // Generate simple shareable coordinates / metadata or copy url
    if (navigator.clipboard) {
      navigator.clipboard.writeText(look.generated_image_url);
      alert('🔒 Lookbook URL copied securely to clipboard!');
    } else {
      alert(`Share link: ${look.generated_image_url}`);
    }
  };

  // Drag logic for slider comparison inside card
  const handleMove = (lookId: string, clientX: number) => {
    const container = containerRefs.current[lookId];
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPositions(prev => ({ ...prev, [lookId]: percentage }));
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (lookId: string, e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(lookId, e.clientX);
  };

  const handleTouchMove = (lookId: string, e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(lookId, e.touches[0].clientX);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="saved-looks-screen">
      
      {/* Title */}
      <div className="space-y-1.5 text-center sm:text-left border-b border-[#E5E1DA] pb-6">
        <h1 className="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A] flex items-center justify-center sm:justify-start gap-2">
          <Layers className="h-6 w-6 text-[#9D9689]" />
          <span>My Generative <span className="italic text-[#9D9689]">Lookbook</span></span>
        </h1>
        <p className="text-xs text-[#9D9689] font-medium max-w-md">
          Scroll through your virtual fitting sessions. Drag comparisons to analyze before/after matches, or download files to share with friends.
        </p>
      </div>

      {savedLooks.length === 0 ? (
        <div className="py-12" id="saved-looks-empty">
          <div className="text-center rounded-3xl border border-[#E5E1DA] p-12 bg-white max-w-sm mx-auto space-y-4 shadow-sm">
            <LayoutTemplate className="h-8 w-8 text-[#9D9689]/70 mx-auto" />
            <h3 className="text-base font-serif font-bold text-[#1A1A1A]">No Saved Looks</h3>
            <p className="text-xs text-[#9D9689] font-medium leading-relaxed">
              Your lookbook is currently empty. Run AI outfits inside the Try-On studio and select "Save Look" to compile them.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="saved-looks-grid">
          {savedLooks.map((look) => {
            const generated = look.generated_look;
            if (!generated) return null;

            const sliderPos = sliderPositions[look.id] !== undefined ? sliderPositions[look.id] : 50;

            return (
              <div 
                key={look.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#E5E1DA] bg-white p-4 space-y-4 shadow-sm hover:border-black transition-all"
                id={`saved-look-card-${look.id}`}
              >
                
                {/* 1. Before/After Interactive Slidability */}
                <div 
                  ref={el => containerRefs.current[look.id] = el}
                  onMouseMove={(e) => handleMouseMove(look.id, e)}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchMove={(e) => handleTouchMove(look.id, e)}
                  className="before-after-slider relative aspect-[3/4] w-full rounded-2xl bg-[#F2F0EC] overflow-hidden cursor-ew-resize border border-[#E5E1DA] shadow-inner"
                >
                  {/* Before Frame (Standing Human Pose) */}
                  <img 
                    src={generated.user_image_url} 
                    alt="Pose Base" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover select-none"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-black text-white px-2 py-0.5 rounded text-[8px] tracking-wider font-mono select-none uppercase font-bold">
                    Pose Source
                  </div>

                  {/* After Frame (AI Dress Transfer) */}
                  <div 
                    className="absolute inset-y-0 right-0 overflow-hidden"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <img 
                      src={generated.generated_image_url} 
                      alt="AI Styled Match" 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover select-none"
                      style={{ 
                        width: '380px', // Fallback, scale adjusted via box sizing
                        maxWidth: 'none'
                      }}
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white text-black font-serif font-bold border border-black px-2 py-0.5 rounded text-[8px] tracking-wider select-none uppercase shadow-sm">
                      AI Wear Attached
                    </div>
                  </div>

                  {/* Divider Line Handle */}
                  <div 
                    onMouseDown={handleMouseDown}
                    onTouchStart={handleMouseDown}
                    className="absolute inset-y-0 w-1 bg-white cursor-ew-resize flex items-center justify-center"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="h-6 w-6 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow border border-black/20 pointer-events-none">
                      <RefreshCw className="h-2.5 w-2.5 text-[#9D9689]" />
                    </div>
                  </div>
                </div>

                {/* 2. Metadata */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-serif font-black text-[#1A1A1A] line-clamp-1">{generated.outfit_title}</h4>
                      <p className="text-[9px] font-mono text-[#9D9689] uppercase tracking-wider mt-0.5 font-bold">
                        {generated.category_tried || 'Virtual fitting'} • Curator Look
                      </p>
                    </div>

                    <button
                      onClick={() => onDeleteLook(look.id)}
                      className="text-[#9D9689] hover:text-red-600 p-1.5 rounded-full hover:bg-rose-50 transition-colors"
                      title="De-register look"
                      id={`btn-look-delete-${look.id}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* 3. Action Rows */}
                  <div className="flex gap-2 pt-3 border-t border-[#E5E1DA]">
                    <button
                      onClick={() => handleDownload(generated)}
                      className="flex-1 flex items-center justify-center space-x-1.5 rounded-full border border-[#E5E1DA] bg-white py-2 text-[10px] font-serif font-bold uppercase tracking-widest text-[#1A1A1A] hover:bg-[#F2F0EC] transition-all cursor-pointer shadow-sm"
                      id={`btn-look-download-${look.id}`}
                    >
                      <Download className="h-3 w-3 text-[#9D9689]" />
                      <span>Download</span>
                    </button>

                    <button
                      onClick={() => handleShare(generated)}
                      className="flex-1 flex items-center justify-center space-x-1.5 rounded-full border border-[#E5E1DA] bg-white py-2 text-[10px] font-serif font-bold uppercase tracking-widest text-black hover:bg-neutral-100 transition-all cursor-pointer shadow-sm"
                      id={`btn-look-share-${look.id}`}
                    >
                      <Share2 className="h-3 w-3 text-[#9D9689]" />
                      <span>Copy link</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
