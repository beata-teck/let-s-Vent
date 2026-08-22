import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// The publishable key below is safe to ship in the app — it only works
// alongside Row Level Security policies, which is what actually protects data.
// Never put the "secret" or "service_role" key here.
const SUPABASE_URL = 'https://bwizyftndfjxykqjaopi.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Q0qltk5X1cJ-3ZEOIL8bxQ_rpIX97Kl';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
