/**
 * Simple file-based lead storage for local development.
 * Appends JSON records to data/leads.jsonl (newline-delimited JSON).
 *
 * NOTE: This does NOT persist in serverless environments (Vercel, Netlify).
 * For production, configure Supabase via environment variables.
 */

import { promises as fs } from 'fs';
import path from 'path';
import type { LeadData } from './supabase';

const DATA_DIR = path.join(process.cwd(), 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.jsonl');

export async function appendLeadToFile(lead: LeadData): Promise<void> {
  // Ensure data directory exists
  await fs.mkdir(DATA_DIR, { recursive: true });

  const record = JSON.stringify({
    ...lead,
    created_at: new Date().toISOString(),
  });

  await fs.appendFile(LEADS_FILE, record + '\n', 'utf-8');
}

export async function readAllLeads(): Promise<(LeadData & { created_at: string })[]> {
  try {
    const content = await fs.readFile(LEADS_FILE, 'utf-8');
    return content
      .split('\n')
      .filter(Boolean)
      .map((line) => JSON.parse(line));
  } catch {
    return [];
  }
}
