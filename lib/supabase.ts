/**
 * Supabase Client Configuration
 * Initializes Supabase with SecureStore for session persistence
 * Uses lazy initialization to avoid errors during module load
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { config, isCloudEnabled } from './config';

// SecureStore adapter for Supabase auth
// Note: SecureStore only works on native platforms, fallback to memory on web
const supabaseStorage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      if (Platform.OS === 'web') {
        return localStorage.getItem(key);
      }
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.warn('Error getting item from SecureStore:', error);
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem(key, value);
        return;
      }
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.warn('Error setting item in SecureStore:', error);
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      if (Platform.OS === 'web') {
        localStorage.removeItem(key);
        return;
      }
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.warn('Error removing item from SecureStore:', error);
    }
  },
};

// Singleton Supabase client (lazy initialized)
let supabaseInstance: SupabaseClient | null = null;

function createSupabaseClient(): SupabaseClient | null {
  if (!isCloudEnabled()) {
    return null;
  }

  try {
    return createClient(config.supabase.url, config.supabase.anonKey, {
      auth: {
        storage: supabaseStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false, // Important for React Native
      },
    });
  } catch (error) {
    console.warn('Failed to create Supabase client:', error);
    return null;
  }
}

// Export getter function for lazy initialization
export function getSupabase(): SupabaseClient | null {
  if (supabaseInstance === null && isCloudEnabled()) {
    supabaseInstance = createSupabaseClient();
  }
  return supabaseInstance;
}

// For backward compatibility (may be null)
export const supabase = isCloudEnabled() ? createSupabaseClient() : null;

// Database types (will be generated from schema later)
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          display_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_kanji_progress: {
        Row: {
          id: string;
          user_id: string;
          kanji_id: string;
          character: string;
          srs_interval: number;
          srs_ease_factor: number;
          srs_repetitions: number;
          next_review_date: string;
          review_count: number;
          last_reviewed_at: string | null;
          created_at: string;
          updated_at: string;
          deleted_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          kanji_id: string;
          character: string;
          srs_interval?: number;
          srs_ease_factor?: number;
          srs_repetitions?: number;
          next_review_date: string;
          review_count?: number;
          last_reviewed_at?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          kanji_id?: string;
          character?: string;
          srs_interval?: number;
          srs_ease_factor?: number;
          srs_repetitions?: number;
          next_review_date?: string;
          review_count?: number;
          last_reviewed_at?: string | null;
          created_at?: string;
          updated_at?: string;
          deleted_at?: string | null;
        };
      };
      user_stats: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          review_count: number;
          correct_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          date: string;
          review_count?: number;
          correct_count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          date?: string;
          review_count?: number;
          correct_count?: number;
          created_at?: string;
        };
      };
    };
  };
};
