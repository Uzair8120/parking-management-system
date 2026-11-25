import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hsnmvabzqzhccqrjmbwa.supabase.co";
const supabaseKey = "sb_publishable_DuiRiuKm5n6tfNKc_KTSTQ_oHJGcpqv";

export const supabase = createClient(supabaseUrl, supabaseKey);
