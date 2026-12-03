import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://oqsgwdjdrckifneahswk.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_xblGYtL9dMFCwyUn3eMTIQ_rHwjEXta';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
