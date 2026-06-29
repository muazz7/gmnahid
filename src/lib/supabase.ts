import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type TimeOption = {
  label: string;
  description: string;
  emoji: string;
};

export type VibeOption = {
  label: string;
  emoji: string;
};

export type Invitation = {
  id: string;
  name: string;
  custom_message: string | null;
  custom_question: string | null;
  custom_time_options: TimeOption[] | null;
  custom_vibe_options: VibeOption[] | null;
  status: 'pending' | 'accepted' | 'declined';
  selected_date: string | null;
  selected_time: string | null;
  selected_vibe: string[] | null;
  created_at: string;
  responded_at: string | null;
};
