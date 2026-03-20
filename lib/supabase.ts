/**
 * Supabase client for GrowthPulse AI lead storage.
 *
 * Table schema (run in Supabase SQL editor):
 *
 *   create table leads (
 *     id          uuid primary key default gen_random_uuid(),
 *     created_at  timestamptz default now(),
 *     name        text not null,
 *     email       text not null,
 *     company     text,
 *     arr         text,
 *     team_size   text,
 *     message     text,
 *     utm_source  text,
 *     utm_medium  text,
 *     utm_campaign text,
 *     utm_term    text,
 *     utm_content text,
 *     ab_variants jsonb,
 *     plan_interest text
 *   );
 *
 *   -- Enable RLS and allow inserts from anon role:
 *   alter table leads enable row level security;
 *   create policy "Allow anon inserts" on leads for insert to anon with check (true);
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

// Only create client if credentials are provided
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export type LeadData = {
  name: string;
  email: string;
  company?: string;
  arr?: string;
  team_size?: string;
  message?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  ab_variants?: Record<string, string>;
  plan_interest?: string;
};

/** Insert a lead into Supabase. Returns true on success. */
export async function insertLead(data: LeadData): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    console.warn('[Supabase] No credentials — lead not persisted to DB:', data.email);
    return { ok: true }; // Graceful degradation for demo
  }

  const { error } = await supabase.from('leads').insert([data]);
  if (error) {
    console.error('[Supabase] Insert error:', error);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}
