/**
 * Environment configuration
 * Loads Supabase credentials from environment variables
 */

// Environment variables for Supabase
// These should be set in .env.local (local development) or in your deployment platform
export const config = {
  supabase: {
    url: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
    anonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  },
  oauth: {
    redirectUrl: 'kanjio://auth/callback',
  },
} as const;

// Validate required environment variables
export function validateConfig() {
  const missing: string[] = [];

  if (!config.supabase.url) {
    missing.push('EXPO_PUBLIC_SUPABASE_URL');
  }

  if (!config.supabase.anonKey) {
    missing.push('EXPO_PUBLIC_SUPABASE_ANON_KEY');
  }

  if (missing.length > 0) {
    console.warn(
      `⚠️  Missing environment variables: ${missing.join(', ')}\n` +
      `   Cloud sync features will be disabled.\n` +
      `   See .env.local.example for setup instructions.`
    );
    return false;
  }

  return true;
}

/**
 * Check if cloud features are available
 */
export function isCloudEnabled(): boolean {
  return Boolean(config.supabase.url && config.supabase.anonKey);
}
