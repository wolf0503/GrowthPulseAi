import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { insertLead, type LeadData } from '@/lib/supabase';
import { appendLeadToFile } from '@/lib/file-store';

const leadSchema = z.object({
  name: z.string().min(2, 'Name too short'),
  email: z.string().email('Invalid email'),
  company: z.string().min(1, 'Company required'),
  arr: z.string().min(1, 'ARR required'),
  team_size: z.string().optional(),
  plan_interest: z.string().optional(),
  message: z.string().optional(),
  // UTM params
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
  utm_term: z.string().optional(),
  utm_content: z.string().optional(),
  // A/B test variants
  ab_variants: z.record(z.string(), z.string()).optional(),
});

export async function POST(request: NextRequest) {
  // Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  // Validate
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const issues = parsed.error.issues;
    const firstIssue = issues[0];
    return NextResponse.json(
      { error: firstIssue?.message ?? 'Validation failed', details: issues },
      { status: 422 }
    );
  }

  const data = parsed.data;
  const leadData: LeadData = {
    name: data.name,
    email: data.email,
    company: data.company,
    arr: data.arr,
    team_size: data.team_size,
    plan_interest: data.plan_interest,
    message: data.message,
    utm_source: data.utm_source,
    utm_medium: data.utm_medium,
    utm_campaign: data.utm_campaign,
    utm_term: data.utm_term,
    utm_content: data.utm_content,
    ab_variants: data.ab_variants,
  };

  // Persist to file (dev / fallback)
  try {
    await appendLeadToFile(leadData);
  } catch (err) {
    // Non-fatal: file writes may fail in serverless environments
    console.warn('[FileStore] Could not write lead to file:', err);
  }

  // Persist to Supabase (production)
  const { ok, error } = await insertLead(leadData);
  if (!ok) {
    // Log but don't block — file store is our fallback
    console.error('[Supabase] Failed to insert lead:', error);
  }

  return NextResponse.json({ success: true }, { status: 201 });
}

// Reject non-POST methods
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
