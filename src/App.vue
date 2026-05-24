<template>
  <div class="min-h-screen flex flex-col justify-between bg-stone-950 font-sans tracking-tight text-stone-100">
    <!-- Navbar -->
    <Navbar 
      :current-view="currentView" 
      :user="user" 
      :is-engine-live="isEngineLive"
      @set-view="handleRouteRedirect" 
      @logout="handleLogout" 
    />

    <!-- Main View Routing -->
    <main class="flex-grow">
      <transition name="fade" mode="out-in">
        <KeepAlive>
          <component 
            :is="activeComponent"
            v-bind="activeComponentProps"
            @set-view="handleRouteRedirect"
            @auth-success="handleAuthSuccess"
            @upload-photo="handleUploadPhoto"
            @select-photo="handleSelectPhoto"
            @delete-photo="handleDeletePhoto"
            @select-toggle="handleSelectGarmentToggle"
            @clear-garments="handleClearGarments"
            @direct-try-on="handleDirectTryOn"
            @favorite-toggle="handleFavoriteToggle"
            @save-look="handleSaveLook"
            @delete-look="handleDeleteLook"
          />
        </KeepAlive>
      </transition>
    </main>

    <!-- Footer -->
    <footer class="w-full border-t border-stone-900 bg-stone-950 py-8 px-4 text-center">
      <p class="text-[10px] uppercase font-mono tracking-widest text-stone-600">
        FitMirror Lite Studio © 2026 • Powered by Replicate Diffusion Models
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { Outfit, UserProfile, UserPhoto, SavedLook, GeneratedLook } from './types';
import Navbar from './components/Navbar.vue';
import LandingPage from './components/LandingPage.vue';
import WardrobeCatalog from './components/WardrobeCatalog.vue';
import TryOnStudio from './components/TryOnStudio.vue';
import Dashboard from './components/Dashboard.vue';
import UploadPosePage from './components/UploadPosePage.vue';
import SavedLooksPanel from './components/SavedLooksPanel.vue';

const currentView = ref<string>('landing');
const user = ref<UserProfile | null>({
  id: 'usr-default',
  name: 'Phumeza Sithukuza',
  email: 'sithukuzaphumeza@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
  created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
});
const photos = ref<UserPhoto[]>([
  {
    id: 'photo-1',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    is_selected: true
  }
]);
const savedLooks = ref<SavedLook[]>([]);
const favorites = ref<string[]>([]);
const selectedOutfits = ref<Outfit[]>([]);
const isEngineLive = ref<boolean>(false);

// Map view names to component types
const activeComponent = computed(() => {
  switch (currentView.value) {
    case 'landing': return LandingPage;
    case 'catalog': return WardrobeCatalog;
    case 'studio': return TryOnStudio;
    case 'dashboard': return Dashboard;
    case 'photos': return UploadPosePage;
    case 'saved': return SavedLooksPanel;
    default: return LandingPage;
  }
});

const activeComponentProps = computed(() => {
  switch (currentView.value) {
    case 'landing':
      return { user: user.value };
    case 'catalog':
      return {
        selectedOutfits: selectedOutfits.value,
        favorites: favorites.value
      };
    case 'studio':
      return {
        userPhotos: photos.value,
        selectedGarments: selectedOutfits.value,
        savedLooks: savedLooks.value
      };
    case 'dashboard':
      return {
        user: user.value,
        photos: photos.value,
        savedLooks: savedLooks.value
      };
    case 'photos':
      return {
        photos: photos.value
      };
    case 'saved':
      return {
        savedLooks: savedLooks.value
      };
    default:
      return {};
  }
});

// Load User profile & dashboard data on mount
onMounted(async () => {
  try {
    const res = await fetch('/api/auth/profile');
    if (res.ok) {
      const data = await res.json();
      user.value = data.user;
    }
  } catch (e) {
    console.error('Profile fetch failed:', e);
  }
});

// Reactively dynamic user data fetch
watch(() => user.value?.id, async (newId) => {
  if (!newId) {
    photos.value = [];
    savedLooks.value = [];
    return;
  }

  try {
    // Photos
    const photosRes = await fetch('/api/photos');
    if (photosRes.ok) {
      const photosData = await photosRes.json();
      photos.value = photosData.photos;
    }

    // Saved Looks
    const looksRes = await fetch('/api/saved-looks');
    if (looksRes.ok) {
      const looksData = await looksRes.json();
      savedLooks.value = looksData.savedLooks;
    }
  } catch (e) {
    console.error('Error loading user details:', e);
  }
}, { immediate: true });

// Actions
const handleAuthSuccess = (authenticatedUser: UserProfile) => {
  user.value = authenticatedUser;
  currentView.value = 'studio';
};

const handleLogout = async () => {
  try {
    await fetch('/api/auth/logout', { method: 'POST' });
  } catch (e) {
    console.error('Log out failed:', e);
  }
  user.value = null;
  photos.value = [];
  savedLooks.value = [];
  selectedOutfits.value = [];
  currentView.value = 'landing';
};

const handleUploadPhoto = async (base64String: string) => {
  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: base64String }),
    });
    if (res.ok) {
      const data = await res.json();
      // Unselect others, select new
      photos.value = photos.value.map(p => ({ ...p, is_selected: false }));
      photos.value.unshift(data.photo);
    }
  } catch (e) {
    console.error('Error uploading pose photo:', e);
  }
};

const handleSelectPhoto = async (id: string) => {
  if (!id) {
    photos.value = photos.value.map(p => ({ ...p, is_selected: false }));
    return;
  }
  try {
    const res = await fetch(`/api/photos/${id}/select`, { method: 'POST' });
    if (res.ok) {
      photos.value = photos.value.map(p => ({
        ...p,
        is_selected: p.id === id
      }));
    }
  } catch (e) {
    console.error('Error selecting pose:', e);
  }
};

const handleDeletePhoto = async (id: string) => {
  try {
    const res = await fetch(`/api/photos/${id}`, { method: 'DELETE' });
    if (res.ok) {
      photos.value = photos.value.filter(p => p.id !== id);
      if (photos.value.length > 0 && !photos.value.some(p => p.is_selected)) {
        photos.value[0].is_selected = true;
      }
    }
  } catch (e) {
    console.error('Error removing pose:', e);
  }
};

const handleSelectGarmentToggle = (item: Outfit) => {
  const exists = selectedOutfits.value.some(o => o.id === item.id);
  if (exists) {
    selectedOutfits.value = selectedOutfits.value.filter(o => o.id !== item.id);
  } else {
    if (selectedOutfits.value.length >= 2) {
      alert('💡 Max 2 garments in your current fitting workbench. Try clearing some items.');
      return;
    }
    selectedOutfits.value.push(item);
  }
};

const handleClearGarments = () => {
  selectedOutfits.value = [];
};

const handleDirectTryOn = (item: Outfit) => {
  const exists = selectedOutfits.value.some(o => o.id === item.id);
  if (!exists) {
    selectedOutfits.value = [item];
  }
  currentView.value = 'studio';
};

const handleFavoriteToggle = (id: string) => {
  if (favorites.value.includes(id)) {
    favorites.value = favorites.value.filter(f => f !== id);
  } else {
    favorites.value.push(id);
  }
};

const handleSaveLook = async (look: GeneratedLook) => {
  try {
    const res = await fetch('/api/saved-looks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ generatedLook: look }),
    });
    if (res.ok) {
      const data = await res.json();
      savedLooks.value.unshift(data.savedLook);
      isEngineLive.value = data.mode === 'live';
    }
  } catch (e) {
    console.error('Error saving look:', e);
  }
};

const handleDeleteLook = async (id: string) => {
  try {
    const res = await fetch(`/api/saved-looks/${id}`, { method: 'DELETE' });
    if (res.ok) {
      savedLooks.value = savedLooks.value.filter(l => l.id !== id && l.generated_look?.id !== id);
    }
  } catch (e) {
    console.error('Error removing look:', e);
  }
};

const handleRouteRedirect = (viewRoute: string) => {
  currentView.value = viewRoute;
};
</script>

<style>
/* Vue transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
