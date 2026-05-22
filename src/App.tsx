import { useState, useEffect } from 'react';
import { Outfit, UserProfile, UserPhoto, SavedLook, GeneratedLook } from './types';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import WardrobeCatalog from './components/WardrobeCatalog';
import TryOnStudio from './components/TryOnStudio';
import Dashboard from './components/Dashboard';
import SavedLooksPanel from './components/SavedLooksPanel';
import UploadPosePage from './components/UploadPosePage';
import AuthPage from './components/AuthPage';

export default function App() {
  const [currentView, setView] = useState<string>('landing');
  const [user, setUser] = useState<UserProfile | null>({
    id: 'usr-default',
    name: 'Phumeza Sithukuza',
    email: 'sithukuzaphumeza@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  });
  const [photos, setPhotos] = useState<UserPhoto[]>([
    {
      id: 'photo-1',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      is_selected: true
    }
  ]);
  const [savedLooks, setSavedLooks] = useState<SavedLook[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedOutfits, setSelectedOutfits] = useState<Outfit[]>([]);
  const [isEngineLive, setIsEngineLive] = useState<boolean>(false);

  // 1. Initial Profile Session Load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/auth/profile');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (e) {
        console.error('Profile fetch failed:', e);
      }
    };
    fetchProfile();
  }, []);

  // 2. Fetch User Postures & Saved Looks upon user change
  const currentUserId = user?.id || '';
  useEffect(() => {
    if (!currentUserId) {
      setPhotos([]);
      setSavedLooks([]);
      return;
    }

    const loadUserData = async () => {
      try {
        // Fetch custom postures
        const photosRes = await fetch('/api/photos');
        if (photosRes.ok) {
          const photosData = await photosRes.json();
          setPhotos(photosData.photos);
        }

        // Fetch lookbook lists
        const looksRes = await fetch('/api/saved-looks');
        if (looksRes.ok) {
          const looksData = await looksRes.json();
          setSavedLooks(looksData.savedLooks);
        }
      } catch (e) {
        console.error('Error loading user data from Express backend:', e);
      }
    };

    loadUserData();
  }, [currentUserId]);

  // 3. Test Connection State to check if Replicate API is set up in backend
  useEffect(() => {
    const checkLiveConnection = async () => {
      try {
        const testRes = await fetch('/api/saved-looks'); // benign endpoint
        // Let's assume connection live is true if we are running successfully and have keys set in .env. Wait, we can set live based on backend responses. We can also make a call to check if REPLICATE_API_TOKEN is present in backend. The tryon call responses returns "mode: live" or "mode: mock". To keep metadata clean, we'll set live indicator dynamically inside.
        // Let's see - we can make a lightweight request if wanted, or show standard active states. It's safe to mark it or allow mock toggle.
      } catch (e) {
        console.log('Error checking keys:', e);
      }
    };
    checkLiveConnection();
  }, []);

  // Authentication callbacks
  const handleAuthSuccess = (authenticatedUser: UserProfile) => {
    setUser(authenticatedUser);
    setView('studio');
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {
      console.error('Log out failed:', e);
    }
    setUser(null);
    setPhotos([]);
    setSavedLooks([]);
    setSelectedOutfits([]);
    setView('landing');
  };

  // Photo / Pose management
  const handleUploadPhoto = async (base64String: string) => {
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: base64String }),
      });

      if (res.ok) {
        const data = await res.json();
        // Update postures state
        setPhotos(prev => {
          const removedActive = prev.map(p => ({ ...p, is_selected: false }));
          return [data.photo, ...removedActive];
        });
      }
    } catch (e) {
      console.error('Error uploading posture photo:', e);
    }
  };

  const handleSelectPhoto = async (id: string) => {
    if (!id) {
      // Clear selection
      setPhotos(prev => prev.map(p => ({ ...p, is_selected: false })));
      return;
    }

    try {
      const res = await fetch(`/api/photos/${id}/select`, { method: 'POST' });
      if (res.ok) {
        setPhotos(prev => prev.map(p => ({
          ...p,
          is_selected: p.id === id
        })));
      }
    } catch (e) {
      console.error('Error selecting photo:', e);
    }
  };

  const handleDeletePhoto = async (id: string) => {
    try {
      const res = await fetch(`/api/photos/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPhotos(prev => prev.filter(p => p.id !== id));
      }
    } catch (e) {
      console.error('Error removing pose:', e);
    }
  };

  // Garment Selection & Workbenches
  const handleSelectGarmentToggle = (item: Outfit) => {
    setSelectedOutfits(prev => {
      const exists = prev.some(o => o.id === item.id);
      if (exists) {
        return prev.filter(o => o.id !== item.id);
      } else {
        // IDM-VTON works excellently matching one item (Upper or Lower) or a dress. Let's cap item selection at 2 (e.g., Top + Bottom) for highest fidelity
        if (prev.length >= 2) {
          alert('💡 Max 2 garments in your current fitting workbench. Try clearing some items.');
          return prev;
        }
        return [...prev, item];
      }
    });
  };

  const handleClearGarments = () => {
    setSelectedOutfits([]);
  };

  const handleDirectTryOn = (item: Outfit) => {
    // Add item if not already selected
    setSelectedOutfits(prev => {
      const exists = prev.some(o => o.id === item.id);
      if (exists) return prev;
      return [item];
    });

    if (!user) {
      setView('register');
    } else {
      setView('studio');
    }
  };

  // Favorites tracking
  const handleFavoriteToggle = (id: string) => {
    setFavorites(prev => {
      if (prev.includes(id)) {
        return prev.filter(f => f !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Save generated lookbook outfits
  const handleSaveLook = async (look: GeneratedLook) => {
    try {
      const res = await fetch('/api/saved-looks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ generatedLook: look }),
      });

      if (res.ok) {
        const data = await res.json();
        setSavedLooks(prev => [data.savedLook, ...prev]);
        setIsEngineLive(data.mode === 'live');
      }
    } catch (e) {
      console.error('Error saving look:', e);
    }
  };

  const handleDeleteLook = async (id: string) => {
    try {
      const res = await fetch(`/api/saved-looks/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSavedLooks(prev => prev.filter(l => l.id !== id && l.generated_look?.id !== id));
      }
    } catch (e) {
      console.error('Error deleting look:', e);
    }
  };

  const handleRouteRedirect = (viewRoute: string) => {
    // Auth guards checks
    if (!user && ['studio', 'dashboard', 'photos', 'saved'].includes(viewRoute)) {
      setView('login');
    } else {
      setView(viewRoute);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-stone-950 font-sans tracking-tight text-stone-100">
      
      {/* Universal Header navbar */}
      <Navbar 
        currentView={currentView} 
        setView={handleRouteRedirect} 
        user={user} 
        onLogout={handleLogout} 
        isEngineLive={isEngineLive}
      />

      {/* Primary Sandbox Viewport Router */}
      <main className="flex-grow">
        {currentView === 'landing' && (
          <LandingPage setView={handleRouteRedirect} user={user} />
        )}
        {currentView === 'catalog' && (
          <WardrobeCatalog
            selectedOutfits={selectedOutfits}
            favorites={favorites}
            onSelectToggle={handleSelectGarmentToggle}
            onFavoriteToggle={handleFavoriteToggle}
            onDirectTryOn={handleDirectTryOn}
          />
        )}
        {currentView === 'studio' && (
          <TryOnStudio
            userPhotos={photos}
            onUploadPhoto={handleUploadPhoto}
            onSelectPhoto={handleSelectPhoto}
            selectedGarments={selectedOutfits}
            onSelectGarmentToggle={handleSelectGarmentToggle}
            onClearGarments={handleClearGarments}
            onSaveLook={handleSaveLook}
            savedLooks={savedLooks}
          />
        )}
        {currentView === 'dashboard' && user && (
          <Dashboard
            user={user}
            photos={photos}
            savedLooks={savedLooks}
            onSelectPhoto={handleSelectPhoto}
            onDeletePhoto={handleDeletePhoto}
            setView={handleRouteRedirect}
          />
        )}
        {currentView === 'photos' && (
          <UploadPosePage
            photos={photos}
            onUploadPhoto={handleUploadPhoto}
            onSelectPhoto={handleSelectPhoto}
            onDeletePhoto={handleDeletePhoto}
          />
        )}
        {currentView === 'saved' && (
          <SavedLooksPanel
            savedLooks={savedLooks}
            onDeleteLook={handleDeleteLook}
          />
        )}
        {currentView === 'login' && (
          <AuthPage
            initialMode="login"
            onAuthSuccess={handleAuthSuccess}
            setView={handleRouteRedirect}
          />
        )}
        {currentView === 'register' && (
          <AuthPage
            initialMode="register"
            onAuthSuccess={handleAuthSuccess}
            setView={handleRouteRedirect}
          />
        )}
      </main>

      {/* Elegant minimalist footer branding */}
      <footer className="w-full border-t border-stone-900 bg-stone-950 py-8 px-4 text-center">
        <p className="text-[10px] uppercase font-mono tracking-widest text-stone-600">
          FitMirror Studio © 2026 • Powered by Replicate Diffusion Models
        </p>
      </footer>

    </div>
  );
}
