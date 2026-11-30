import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import {
  STORAGE_DIR,
  readEnquiriesFromDisk,
  readDocRequestsFromDisk,
  listChatLeads
} from '@/lib/storage';
import { getAllPosts } from '@/lib/posts-store';
import {
  getMongoStatus,
  saveRuntimeMongoConfig,
  getMongoDatabase
} from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

function readSubscriberCount() {
  try {
    const p = path.join(STORAGE_DIR, 'newsletter-subscribers.json');
    if (fs.existsSync(p)) {
      const arr = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(arr)) return arr.length;
    }
  } catch (_) {
    // ignore
  }
  return 0;
}

export async function GET() {
  try {
    const [mongoStatus, posts, chatLeads] = await Promise.all([
      getMongoStatus(),
      getAllPosts({ includeDrafts: true }),
      listChatLeads()
    ]);
    const enquiries = readEnquiriesFromDisk();
    const docRequests = readDocRequestsFromDisk();
    const subscriberCount = readSubscriberCount();

    return NextResponse.json({
      ok: true,
      mongoStatus,
      metrics: {
        totalEnquiries: enquiries.length,
        receivedEnquiries: enquiries.filter((e) => (e.status || 'received') === 'received').length,
        inReviewEnquiries: enquiries.filter((e) => e.status === 'in-review').length,
        quotedEnquiries: enquiries.filter((e) => e.status === 'quoted').length,
        starwoodsEnquiries: enquiries.filter((e) =>
          String(e.requirement?.brand || '').toLowerCase().includes('starwood')
        ).length,
        packingPlywoodEnquiries: enquiries.filter((e) =>
          String(e.requirement?.brand || '').toLowerCase().includes('packing')
        ).length,
        totalDocRequests: docRequests.length,
        pendingDocRequests: docRequests.filter((d) => (d.status || 'pending') === 'pending').length,
        totalPosts: posts.length,
        publishedPosts: posts.filter((p) => (p.status || 'published') === 'published').length,
        draftPosts: posts.filter((p) => p.status === 'draft').length,
        totalChatLeads: chatLeads.length,
        newChatLeads: chatLeads.filter((c) => (c.status || 'new') === 'new').length,
        subscriberCount
      }
    });
  } catch (_) {
    return NextResponse.json(
      { ok: false, errors: ['Failed to load admin overview.'] },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (body.action === 'configure-mongo') {
      saveRuntimeMongoConfig({
        mongodbUri: body.mongodbUri,
        dbName: body.dbName || 'neom_panels_db'
      });
    }

    const db = await getMongoDatabase();
    if (db) {
      const enquiries = readEnquiriesFromDisk();
      const docRequests = readDocRequestsFromDisk();
      const chatLeads = await listChatLeads();
      const posts = await getAllPosts({ includeDrafts: true });

      for (const e of enquiries) {
        await db
          .collection('enquiries')
          .updateOne({ reference: e.reference }, { $set: e }, { upsert: true });
      }
      for (const c of chatLeads) {
        await db
          .collection('chat_leads')
          .updateOne({ reference: c.reference }, { $set: c }, { upsert: true });
      }
      for (const d of docRequests) {
        await db
          .collection('document_requests')
          .updateOne({ reference: d.reference }, { $set: d }, { upsert: true });
      }
      for (const p of posts) {
        await db.collection('posts').updateOne({ id: p.id }, { $set: p }, { upsert: true });
      }
    }

    const mongoStatus = await getMongoStatus();
    return NextResponse.json({
      ok: true,
      mongoStatus
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, errors: [err.message || 'Could not update MongoDB settings.'] },
      { status: 500 }
    );
  }
}
