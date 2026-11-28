import { createClient } from "@supabase/supabase-js";

// 値は .env.local に書きます（GitHub には上がりません）
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// 設定がまだのときは null にして、画面側で案内を出す
export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
