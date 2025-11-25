// src/lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://SEU_URL_DO_SUPABASE.supabase.co";
const SUPABASE_ANON_KEY = "SUA_ANON_KEY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
