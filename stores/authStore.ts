/**
 * Auth Store - Zustand store for authentication state
 * Manages user session and listens to Supabase auth changes
 */

import { create } from 'zustand';
import { getSupabase } from '@/lib/supabase';
import { isCloudEnabled } from '@/lib/config';
import type { User, Session } from '@supabase/supabase-js';
import {
  signInWithGoogle,
  signInWithApple,
  signOut as authSignOut,
  getCurrentUser,
  getCurrentSession,
} from '@/lib/services/authService';

interface AuthState {
  // State
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;

  // Actions
  initialize: () => Promise<void>;
  cleanup: () => void;
  signInWithGoogle: () => Promise<boolean>;
  signInWithApple: () => Promise<boolean>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

// Store subscription reference for cleanup
let authSubscription: { unsubscribe: () => void } | null = null;

export const useAuthStore = create<AuthState>()((set, get) => ({
  // Initial state
  user: null,
  session: null,
  isLoading: false,
  isInitialized: false,
  error: null,

  /**
   * Initialize auth state and set up auth listener
   */
  initialize: async () => {
    const supabase = getSupabase();
    if (!isCloudEnabled() || !supabase) {
      set({ isInitialized: true });
      return;
    }

    try {
      // Get current session
      const session = await getCurrentSession();
      const user = session?.user || null;

      set({
        user,
        session,
        isInitialized: true,
      });

      // Clean up previous subscription if exists
      if (authSubscription) {
        authSubscription.unsubscribe();
        authSubscription = null;
      }

      // Set up auth state change listener
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        console.log('Auth state changed:', event);

        set({
          user: session?.user || null,
          session,
        });

        // Trigger sync on sign in
        if (event === 'SIGNED_IN' && session?.user) {
          // Import and trigger sync (to avoid circular dependency, we'll handle this in the component)
          console.log('User signed in, should trigger sync');
        }
      });

      // Store subscription for cleanup
      authSubscription = subscription;
    } catch (error) {
      console.error('Failed to initialize auth:', error);
      set({ isInitialized: true });
    }
  },

  /**
   * Cleanup auth listener subscription
   */
  cleanup: () => {
    if (authSubscription) {
      authSubscription.unsubscribe();
      authSubscription = null;
    }
  },

  /**
   * Sign in with Google
   */
  signInWithGoogle: async () => {
    set({ isLoading: true, error: null });

    try {
      const result = await signInWithGoogle();

      if (result.success && result.user && result.session) {
        set({
          user: result.user,
          session: result.session,
          isLoading: false,
        });
        return true;
      } else {
        set({
          error: result.error || 'Google 로그인에 실패했습니다.',
          isLoading: false,
        });
        return false;
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : '로그인 중 오류가 발생했습니다.';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return false;
    }
  },

  /**
   * Sign in with Apple
   */
  signInWithApple: async () => {
    set({ isLoading: true, error: null });

    try {
      const result = await signInWithApple();

      if (result.success && result.user && result.session) {
        set({
          user: result.user,
          session: result.session,
          isLoading: false,
        });
        return true;
      } else {
        set({
          error: result.error || 'Apple 로그인에 실패했습니다.',
          isLoading: false,
        });
        return false;
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : '로그인 중 오류가 발생했습니다.';
      set({
        error: errorMessage,
        isLoading: false,
      });
      return false;
    }
  },

  /**
   * Sign out
   */
  signOut: async () => {
    set({ isLoading: true, error: null });

    try {
      const result = await authSignOut();

      if (result.success) {
        set({
          user: null,
          session: null,
          isLoading: false,
        });
      } else {
        set({
          error: result.error || '로그아웃에 실패했습니다.',
          isLoading: false,
        });
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : '로그아웃 중 오류가 발생했습니다.';
      set({
        error: errorMessage,
        isLoading: false,
      });
    }
  },

  /**
   * Clear error message
   */
  clearError: () => {
    set({ error: null });
  },
}));

/**
 * Utility hook to check if user is logged in
 */
export function useIsLoggedIn(): boolean {
  return useAuthStore((state) => state.user !== null);
}

/**
 * Utility hook to get user display name
 */
export function useUserDisplayName(): string {
  const user = useAuthStore((state) => state.user);

  if (!user) return '게스트';

  return (
    user.user_metadata?.display_name ||
    user.user_metadata?.full_name ||
    user.email?.split('@')[0] ||
    '게스트'
  );
}
