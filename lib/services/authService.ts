/**
 * Authentication Service
 * Handles OAuth sign-in flows for Google and Apple
 * Uses dynamic imports to avoid native module errors in Expo Go
 */

import { getSupabase } from '../supabase';
import { isCloudEnabled } from '../config';
import type { Session, User } from '@supabase/supabase-js';

export interface AuthResult {
  success: boolean;
  user?: User;
  session?: Session;
  error?: string;
}

/**
 * Sign in with Google OAuth
 */
export async function signInWithGoogle(): Promise<AuthResult> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return {
      success: false,
      error: 'Cloud features are not configured. Please set up Supabase credentials.',
    };
  }

  try {
    // Dynamic imports to avoid native module errors at startup
    const { makeRedirectUri } = await import('expo-auth-session');
    const WebBrowser = await import('expo-web-browser');

    WebBrowser.maybeCompleteAuthSession();

    const redirectUrl = makeRedirectUri({
      scheme: 'kanjio',
      path: 'auth/callback',
    });

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl,
        skipBrowserRedirect: false,
      },
    });

    if (error) {
      console.error('Google sign-in error:', error);
      return {
        success: false,
        error: error.message || 'Google 로그인에 실패했습니다.',
      };
    }

    // Open browser for OAuth flow
    if (data.url) {
      const result = await WebBrowser.openAuthSessionAsync(
        data.url,
        redirectUrl
      );

      if (result.type === 'success') {
        // Extract session from URL or wait for auth state change
        const { data: sessionData } = await supabase.auth.getSession();

        if (sessionData.session) {
          return {
            success: true,
            user: sessionData.session.user,
            session: sessionData.session,
          };
        }
      }
    }

    return {
      success: false,
      error: '로그인이 취소되었습니다.',
    };
  } catch (error) {
    console.error('Google sign-in exception:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '로그인 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Sign in with Apple OAuth
 */
export async function signInWithApple(): Promise<AuthResult> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return {
      success: false,
      error: 'Cloud features are not configured. Please set up Supabase credentials.',
    };
  }

  try {
    // Dynamic imports to avoid native module errors at startup
    const { makeRedirectUri } = await import('expo-auth-session');
    const WebBrowser = await import('expo-web-browser');

    WebBrowser.maybeCompleteAuthSession();

    const redirectUrl = makeRedirectUri({
      scheme: 'kanjio',
      path: 'auth/callback',
    });

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'apple',
      options: {
        redirectTo: redirectUrl,
        skipBrowserRedirect: false,
      },
    });

    if (error) {
      console.error('Apple sign-in error:', error);
      return {
        success: false,
        error: error.message || 'Apple 로그인에 실패했습니다.',
      };
    }

    // Open browser for OAuth flow
    if (data.url) {
      const result = await WebBrowser.openAuthSessionAsync(
        data.url,
        redirectUrl
      );

      if (result.type === 'success') {
        // Extract session from URL or wait for auth state change
        const { data: sessionData } = await supabase.auth.getSession();

        if (sessionData.session) {
          return {
            success: true,
            user: sessionData.session.user,
            session: sessionData.session,
          };
        }
      }
    }

    return {
      success: false,
      error: '로그인이 취소되었습니다.',
    };
  } catch (error) {
    console.error('Apple sign-in exception:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '로그인 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Sign out current user
 */
export async function signOut(): Promise<AuthResult> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return { success: false, error: 'Cloud features are not configured.' };
  }

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Sign-out error:', error);
      return {
        success: false,
        error: error.message || '로그아웃에 실패했습니다.',
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Sign-out exception:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '로그아웃 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Get current authenticated user
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return null;
  }

  try {
    const { data } = await supabase.auth.getUser();
    return data.user;
  } catch (error) {
    console.error('Get user error:', error);
    return null;
  }
}

/**
 * Get current session
 */
export async function getCurrentSession(): Promise<Session | null> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return null;
  }

  try {
    const { data } = await supabase.auth.getSession();
    return data.session;
  } catch (error) {
    console.error('Get session error:', error);
    return null;
  }
}

/**
 * Refresh current session
 */
export async function refreshSession(): Promise<Session | null> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return null;
  }

  try {
    const { data, error } = await supabase.auth.refreshSession();

    if (error) {
      console.error('Refresh session error:', error);
      return null;
    }

    return data.session;
  } catch (error) {
    console.error('Refresh session exception:', error);
    return null;
  }
}
