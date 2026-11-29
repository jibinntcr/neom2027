import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import {
  STORAGE_DIR,
  ensureStorageInitialized,
  generateReferenceId,
  isValidEmail
} from '@/lib/storage';
import { getMongoDatabase } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

const SUBSCRIBERS_PATH = path.join(STORAGE_DIR, 'newsletter-subscribers.json');

function readSubscribers() {
  ensureStorageInitialized();
  try {
    if (fs.existsSync(SUBSCRIBERS_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(SUBSCRIBERS_PATH, 'utf8'));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (_) {
    // fallback
  }
  return [];
}

function writeSubscribers(list) {
  ensureStorageInitialized();
  fs.writeFileSync(SUBSCRIBERS_PATH, JSON.stringify(list, null, 2), { mode: 0o600 });
}

export async function GET() {
  try {
    let subscribers = readSubscribers();
    try {
      const db = await getMongoDatabase();
      if (db) {
        const docs = await db
          .collection('newsletter_subscribers')
          .find({}, { projection: { _id: 0 } })
          .sort({ subscribedAt: -1 })
          .toArray();
        if (docs.length > 0) {
          subscribers = docs;
        }
      }
    } catch (_) {
      // use local
    }
    return NextResponse.json({ ok: true, total: subscribers.length, subscribers });
  } catch (_) {
    return NextResponse.json(
      { ok: false, error: 'Unable to load subscribers.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const name = String(body.name || '').trim().slice(0, 100);
    const company = String(body.company || '').trim().slice(0, 120);
    const interest = String(body.interest || '').trim().slice(0, 100);
    const sourcePage = String(body.sourcePage || '/').trim().slice(0, 120);
    const consent = body.consent !== false;
    const honeypot = String(body.website || '').trim();

    if (honeypot) {
      return NextResponse.json({
        ok: true,
        message:
          'Thank you for subscribing to NEOM Panels updates. Stay connected to new materials insights, product developments and industry knowledge.'
      });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { ok: false, error: 'Please confirm your consent to receive updates.' },
        { status: 400 }
      );
    }

    const record = {
      id: generateReferenceId('SUB'),
      email,
      name: name || null,
      company: company || null,
      interest: interest || 'General Updates',
      sourcePage,
      consent: true,
      status: 'subscribed',
      subscribedAt: new Date().toISOString()
    };

    const existing = readSubscribers();
    const alreadyIdx = existing.findIndex((s) => s.email === email);
    if (alreadyIdx >= 0) {
      existing[alreadyIdx] = { ...existing[alreadyIdx], ...record, id: existing[alreadyIdx].id };
    } else {
      existing.unshift(record);
    }
    writeSubscribers(existing);

    try {
      const db = await getMongoDatabase();
      if (db) {
        await db
          .collection('newsletter_subscribers')
          .updateOne({ email }, { $set: record }, { upsert: true });
      }
    } catch (_) {
      // local storage already saved
    }

    return NextResponse.json({
      ok: true,
      id: record.id,
      message:
        'Thank you for subscribing to NEOM Panels updates. Stay connected to new materials insights, product developments and industry knowledge.'
    });
  } catch (_) {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your subscription right now. Please try again.' },
      { status: 500 }
    );
  }
}
