import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ulhiaspyimijcroxgxei.supabase.co";
const supabaseKey = "sb_publishable_X2mN2G5OSbo3IK5KXygcUw_o7Yctxt4";

export const supabase = createClient(supabaseUrl, supabaseKey);