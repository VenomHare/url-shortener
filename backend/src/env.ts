import { createClient } from "@supabase/supabase-js";
import { config } from 'dotenv';
config();
export const HOSTNAME = process.env.HOSTNAME || "http://localhost:3000";
const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY!;
export const NODE_ENV = process.env.NODE_ENV || "sandbox";


export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
) 