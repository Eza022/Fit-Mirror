import { useState, useMemo, useRef, MouseEvent, TouchEvent } from 'react';
import { Sparkles, Wand2, RefreshCcw, Download, Plus, Heart, HelpCircle, Compass, Layers, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { Outfit, UserPhoto, GeneratedLook, SavedLook } from '../types';
import { SAMPLE_OUTFITS, AI_STYLIZED_RECOMMENDATIONS } from '../data';
import UploadZone from './UploadZone';

interface TryOnStudioProps {
  userPhotos: UserPhoto[];
  onUploadPhoto: (base64: string) => void;
  onSelectPhoto: (id: string) => void;
  selectedGarments: Outfit[];
  onSelectGarmentToggle: (outfit: Outfit) => void;
  onClearGarments: () => void;
  onSaveLook: (look: GeneratedLook) => void;
  savedLooks: SavedLook[];
}

export default function TryOnStudio({
  userPhotos,
  onUploadPhoto,
  onSelectPhoto,
  selectedGarments,
  onSelectGarmentToggle,
  onClearGarments,
  onSaveLook,
  savedLooks,
}: TryOnStudioProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [resultLook, setResultLook] = useState<GeneratedLook | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const isDraggingSlider = useRef(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleSliderMouseDown = () => {
    isDraggingSlider.current = true;
  };

  const handleSliderMouseUp = () => {
    isDraggingSlider.current = false;
  };

  const handleSliderMouseMove = (e: MouseEvent) => {
    if (!isDraggingSlider.current) return;
    handleSliderMove(e.clientX);
  };

  const handleSliderTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  // Active user photo pose
  const activePhoto = useMemo(() => {
    return userPhotos.find(p => p.is_selected) || userPhotos[0] || null;
  }, [userPhotos]);

  // Handle generation sequence
  const handleVirtualFitting = async () => {
    if (!activePhoto) {
      setErrorText('Please upload or select a base posture photo first.');
      return;
    }
    if (selectedGarments.length === 0) {
      setErrorText('Please select at least one clothing piece from the catalog below.');
      return;
    }

    setIsGenerating(true);
    setResultLook(null);
    setErrorText(null);

    // Dynamic professional progress steps to visual tryon processes
    const steps = [
      'Configuring posture orientation guidelines...',
      'Isolating garment segmentation bounds...',
      'Stitching textile geometry onto pose coords...',
      'Synthesizing cloth flow texture diffusion...',
      'Decoding high-contrast couture resolution...',
    ];

    let stepIndex = 0;
    setGenerationStep(steps[0]);
    
    const interval = setInterval(() => {
      stepIndex++;
      if (stepIndex < steps.length) {
        setGenerationStep(steps[stepIndex]);
      }
    }, 700);

    try {
      const response = await fetch('/api/tryon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userPhotoUrl: activePhoto.url,
          selectedGarments: selectedGarments,
          garmentDescription: `A high quality fashion product: ${selectedGarments[0].title}. Styled premium.`
        }),
      });

      const data = await response.json();
      clearInterval(interval);

      if (!response.ok) {
        throw new Error(data.error || 'Virtual try-on generation failed');
      }

      setResultLook(data.result);
      setSliderPos(50);
    } catch (e: any) {
      console.error('Fitting error:', e);
      setErrorText(e.message || 'Connecting with Try-On model timed out. Please try again.');
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
    }
  };

  const handleSaveToProfile = (look: GeneratedLook) => {
    onSaveLook(look);
    setResultLook(prev => prev ? { ...prev, is_saved: true } : null);
  };

  // Check if a look is already saved
  const isLookSaved = useMemo(() => {
    if (!resultLook) return false;
    return resultLook.is_saved || savedLooks.some(l => l.generated_look?.outfit_id === resultLook.outfit_id && l.generated_look?.user_image_url === resultLook.user_image_url);
  }, [resultLook, savedLooks]);

  // Load a full recommended preset into the workspace
  const handleLoadRecommendation = (outfitIds: string[]) => {
    onClearGarments();
    outfitIds.forEach(id => {
      const garm = SAMPLE_OUTFITS.find(o => o.id === id);
      if (garm) {
        onSelectGarmentToggle(garm);
      }
    });
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="tryon-studio-screen">
      
      {/* 1. Header Column */}
      <div className="space-y-1.5 border-b border-[#E5E1DA] pb-6 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-serif font-black uppercase text-[#1A1A1A] flex items-center justify-center sm:justify-start gap-2">
          <Sparkles className="h-6 w-6 text-black animate-pulse" />
          <span>Try-On <span className="italic text-[#9D9689]">Studio</span></span>
        </h1>
        <p className="text-xs text-[#9D9689] font-medium max-w-xl">
          Coordinate human postures with clothing items. Run our luxury virtual try-on models to generate and download immediate virtual trials.
        </p>
      </div>

      {errorText && (
        <div className="flex items-center space-x-2 rounded-2xl border border-red-250/40 bg-red-250/20 px-4 py-3 text-xs text-red-200" id="studio-error-banner">
          <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          <span>{errorText}</span>
        </div>
      )}

      {/* 2. Main Workbench Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Workbench Widget: Poses or Selection controls (Col size: 5) */}
        <div className="lg:col-span-5 space-y-6 bg-white border border-[#E5E1DA] rounded-3xl p-5 sm:p-6 shadow-sm">
          
          {/* Posture Configurator block */}
          <div className="space-y-4">
            <h3 className="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">1. Base Posture Portrait</h3>
            
            {activePhoto ? (
              <div className="relative overflow-hidden rounded-2xl border border-[#E5E1DA] bg-[#F2F0EC]/30 p-4 flex gap-4 items-center">
                <div className="aspect-[3/4] h-28 w-21 overflow-hidden rounded-xl border border-[#E5E1DA] bg-white shadow-sm">
                  <img src={activePhoto.url} referrerPolicy="no-referrer" alt="Active Pose" className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 space-y-2">
                  <div>
                    <span className="inline-flex items-center space-x-1.5 rounded-full bg-black px-3 py-1 text-[8px] font-mono tracking-wider text-white uppercase font-bold text-center">
                      <CheckCircle2 className="h-3 w-3 text-white" />
                      <span>Pose Bound</span>
                    </span>
                    <h4 className="text-xs font-serif font-bold text-[#1A1A1A] mt-1.5">Ready for virtual fitting</h4>
                  </div>
                  <button
                    onClick={() => onSelectPhoto('')} // Resets / show upload panel
                    className="text-[10px] uppercase font-serif tracking-widest font-black text-[#9D9689] hover:text-black hover:underline underline-offset-4"
                  >
                    Change posture
                  </button>
                </div>
              </div>
            ) : (
              <UploadZone
                onImageSelected={onUploadPhoto}
                selectedUrl={null}
                onClear={() => {}}
              />
            )}
          </div>

          {/* Clothes selection sandbox block */}
          <div className="space-y-4 pt-4 border-t border-[#E5E1DA]">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-serif font-bold uppercase tracking-widest text-[#9D9689]">2. Selected Pieces</h3>
              {selectedGarments.length > 0 && (
                <button
                  onClick={onClearGarments}
                  className="text-[10px] font-mono uppercase tracking-widest text-[#9D9689] hover:text-black"
                >
                  Clear all
                </button>
              )}
            </div>

            {selectedGarments.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-[#E5E1DA] p-8 text-center bg-[#F2F0EC]/10 space-y-2.5">
                <p className="text-xs text-[#9D9689] font-medium">No garments selected inside sandbox room.</p>
                <p className="text-[9px] text-[#9D9689] font-sans font-bold">Select high-fashion apparel components from the directory below.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {selectedGarments.map((garm) => (
                  <div 
                    key={garm.id}
                    className="flex items-center justify-between rounded-2xl border border-[#E5E1DA] bg-white p-2.5 shadow-sm animate-fade-in"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-8 overflow-hidden rounded bg-[#F2F0EC] border border-[#E5E1DA]">
                        <img src={garm.image_url} referrerPolicy="no-referrer" alt={garm.title} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#1A1A1A] line-clamp-1">{garm.title}</h4>
                        <span className="text-[9px] font-serif font-bold text-[#9D9689] uppercase">{garm.category}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectGarmentToggle(garm)}
                      className="text-[10px] font-serif font-bold uppercase text-[#9D9689] hover:text-red-500 px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Trigger VTON Synthesis */}
          <button
            onClick={handleVirtualFitting}
            disabled={isGenerating || !activePhoto || selectedGarments.length === 0}
            className="w-full flex items-center justify-center space-x-2.5 rounded-full bg-black text-white p-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-98 disabled:opacity-40 transition-all shadow-md cursor-pointer font-serif"
            id="btn-trigger-vton"
          >
            <Wand2 className="h-4 w-4 animate-bounce-short" />
            <span>{isGenerating ? 'Stitching Couture Set...' : 'Run Virtual Try-On'}</span>
          </button>

        </div>

        {/* Right Workbench Widget: Output Result Frame (Col size: 7) */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#E5E1DA] bg-white p-5 sm:p-6 shadow-sm" id="studio-results-frame">
          
          {/* Progress Indicators */}
          {isGenerating && (
            <div className="flex flex-col items-center justify-center py-20 my-auto text-center space-y-6 animate-fade-in" id="vton-loader-layout">
              <div className="relative flex items-center justify-center">
                <div className="absolute h-16 w-16 animate-ping rounded-full border border-black opacity-10" />
                <div className="h-12 w-12 rounded-full border border-black bg-white flex items-center justify-center text-black shadow-md">
                  <RefreshCw className="h-5 w-5 animate-spin" />
                </div>
              </div>
              <div className="space-y-1.5 max-w-sm">
                <span className="block text-[9px] font-mono tracking-widest text-[#9D9689] uppercase font-bold animate-pulse">Fitting Engine Initiated</span>
                <p className="text-xs font-serif font-bold text-[#1A1A1A]">{generationStep}</p>
                <p className="text-[10px] text-[#9D9689] font-medium">Est. time: 14s. Standard diffusion passes running in backend container...</p>
              </div>
            </div>
          )}

          {/* Idle / Select Clothes instruction screen */}
          {!isGenerating && !resultLook && (
            <div className="flex flex-col items-center justify-center py-24 my-auto text-center space-y-4" id="vton-idle-layout">
              <div className="h-12 w-12 rounded-full border border-[#E5E1DA] bg-[#F2F0EC]/50 flex items-center justify-center text-[#9D9689]">
                <Compass className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-serif font-bold text-[#1A1A1A]">Awaiting Studio Coordinates</h4>
                <p className="text-xs text-[#9D9689] max-w-xs font-medium">
                  Upload your pose photo on the left panel, select items from our wardrobe catalog, and launch couture model.
                </p>
              </div>
            </div>
          )}

          {/* Succeeded Result View */}
          {!isGenerating && resultLook && (
            <div className="space-y-6 flex-1 flex flex-col justify-between" id="vton-success-layout">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-1">
                {/* Visual rendering block */}
                <div 
                  ref={sliderContainerRef}
                  onMouseMove={handleSliderMouseMove}
                  onMouseUp={handleSliderMouseUp}
                  onMouseLeave={handleSliderMouseUp}
                  onTouchMove={handleSliderTouchMove}
                  className="before-after-slider md:col-span-7 aspect-[3/4] w-full rounded-2xl bg-[#F2F0EC] overflow-hidden relative border border-[#E5E1DA] shadow-sm cursor-ew-resize select-none" 
                  id="vton-output-image-container"
                >
                  {/* Before Frame (User Portrait) */}
                  <img 
                    src={resultLook.user_image_url} 
                    alt="Original Pose" 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute top-3 left-3 bg-black/85 backdrop-blur-sm px-2.5 py-1 rounded-full text-[8px] tracking-widest font-serif text-white uppercase font-bold select-none z-10">
                    Original Pose
                  </div>

                  {/* After Frame (AI Blended Result) */}
                  <div 
                    className="absolute inset-y-0 right-0 overflow-hidden"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <img 
                      src={resultLook.generated_image_url} 
                      alt="AI Try-On Result" 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
                      style={{ 
                        width: sliderContainerRef.current?.getBoundingClientRect().width || '380px',
                        left: `-${(sliderPos / 100) * (sliderContainerRef.current?.getBoundingClientRect().width || 380)}px`,
                        maxWidth: 'none'
                      }}
                    />
                    <div className="absolute top-3 right-3 bg-white text-black font-bold font-serif px-2.5 py-1 rounded-full text-[8px] tracking-widest uppercase select-none z-10 border border-[#E5E1DA]">
                      AI Fit Output
                    </div>
                  </div>

                  {/* Drag Line Handle */}
                  <div 
                    onMouseDown={handleSliderMouseDown}
                    onTouchStart={handleSliderMouseDown}
                    className="absolute inset-y-0 w-0.5 bg-white cursor-ew-resize flex items-center justify-center z-20"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="h-7 w-7 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-lg border border-[#E5E1DA] pointer-events-none">
                      <RefreshCw className="h-3 w-3 text-[#9D9689]" />
                    </div>
                  </div>
                </div>

                {/* Left hand details panel */}
                <div className="md:col-span-5 space-y-6">
                  <div>
                    <span className="block text-[9px] font-mono uppercase tracking-widest text-[#9D9689] font-bold">Calculated Outfit</span>
                    <h3 className="text-lg font-serif font-bold text-[#1A1A1A] mt-1 italic">{resultLook.outfit_title}</h3>
                    <p className="text-[9px] text-[#9D9689] font-mono mt-1 font-bold">Category Match: {resultLook.category_tried}</p>
                  </div>

                  <div className="border-t border-[#E5E1DA] pt-6 space-y-2.5">
                    <button
                      onClick={() => handleSaveToProfile(resultLook)}
                      disabled={isLookSaved}
                      className={`w-full flex items-center justify-center space-x-1.5 rounded-full py-3 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                        isLookSaved 
                          ? 'border border-[#E5E1DA] bg-[#F2F0EC]/80 text-[#9D9689]' 
                          : 'bg-black text-white hover:bg-neutral-800 shadow'
                      }`}
                      id="studio-btn-save-look"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>{isLookSaved ? 'Saved to Lookbook' : 'Save to Lookbook'}</span>
                    </button>

                    <a
                      href={resultLook.generated_image_url}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-center space-x-1.5 rounded-full border border-[#E5E1DA] bg-white py-3 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:bg-[#F2F0EC] transition-all cursor-pointer shadow-sm"
                    >
                      <Download className="h-3.5 w-3.5 text-[#9D9689]" />
                      <span>Download Image</span>
                    </a>

                    <button
                      onClick={() => {
                        setResultLook(null);
                        onClearGarments();
                      }}
                      className="w-full flex items-center justify-center space-x-1.5 rounded-full border border-dashed border-[#E5E1DA] bg-white py-3 text-xs font-bold uppercase tracking-widest text-[#9D9689] hover:text-black hover:border-black transition-all cursor-pointer shadow-sm"
                    >
                      <RefreshCcw className="h-3.5 w-3.5" />
                      <span>Generate Another Look</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* 3. AI Stylist Recommendations Footer Row */}
      <div className="space-y-4 pt-8 border-t border-[#E5E1DA]" id="stylist-recommendations-footer">
        <div>
          <h2 className="text-xs font-serif font-bold uppercase tracking-widest text-[#1A1A1A]">3. Curated Stylist Recommendations</h2>
          <p className="text-[10px] text-[#9D9689] font-medium mt-0.5">Quickly select these expert-curated silhouettes to test combinations on your posture.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AI_STYLIZED_RECOMMENDATIONS.map((rec) => (
            <div 
              key={rec.id}
              onClick={() => handleLoadRecommendation(rec.outfitIds)}
              className="rounded-2xl border border-[#E5E1DA] bg-white hover:border-black p-5 space-y-4 cursor-pointer transition-all hover:scale-[1.01] shadow-sm"
              id={`preset-rec-${rec.id}`}
            >
              <div className="flex gap-1.5">
                {rec.outfitIds.map(oId => {
                  const o = SAMPLE_OUTFITS.find(item => item.id === oId);
                  if (!o) return null;
                  return (
                    <div key={oId} className="h-10 w-8 overflow-hidden rounded bg-[#F2F0EC] border border-[#E5E1DA]">
                      <img src={o.image_url} referrerPolicy="no-referrer" alt="Mini Item" className="h-full w-full object-cover" />
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-[#1A1A1A] leading-relaxed font-serif italic">
                "{rec.styleNote}"
              </p>
              <div className="text-[9px] font-serif uppercase tracking-wider flex items-center space-x-1 text-black font-bold">
                <Sparkles className="h-3 w-3 text-black" />
                <span>Compile Silhouette Set</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
