export type OutfitCategory = 'Tops' | 'Bottoms' | 'Dresses' | 'Shoes' | 'Accessories';

export interface Outfit {
  id: string;
  title: string;
  category: OutfitCategory;
  image_url: string;
  tags: string[];
  gender?: 'Women' | 'Men' | 'Unisex';
  brand?: string;
  description?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  created_at: string;
}

export interface UserPhoto {
  id: string;
  url: string;
  created_at: string;
  is_selected: boolean;
}

export interface GeneratedLook {
  id: string;
  user_id: string;
  outfit_id: string;
  outfit_title?: string;
  outfit_image_url?: string;
  user_image_url: string;
  generated_image_url: string;
  created_at: string;
  is_saved: boolean;
  category_tried?: OutfitCategory | 'Mixed';
}

export interface SavedLook {
  id: string;
  user_id: string;
  generated_look_id: string;
  generated_look?: GeneratedLook;
  created_at: string;
}

export interface TryOnSession {
  userPhotoUrl: string | null;
  selectedTops: Outfit | null;
  selectedBottoms: Outfit | null;
  selectedDresses: Outfit | null;
  status: 'idle' | 'loading' | 'success' | 'failed';
  resultUrl: string | null;
  error: string | null;
}
