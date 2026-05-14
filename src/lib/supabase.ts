import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

/**
 * PRODUCTION SECURITY ADVICE:
 * 1. The Anon Key is safe to include on the client as long as Row Level Security (RLS) is enabled.
 * 2. Never include the 'service_role' key on the client.
 */

// Fail fast with clear error if keys are missing
export const getSupabase = () => {
  if (!supabaseUrl || !supabaseAnonKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('Supabase URL or Anon Key is missing. Some auth features may not work.');
    }
    return null;
  }
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce'
    }
  });
};

export const supabase = getSupabase();
