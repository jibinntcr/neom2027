import { NextResponse } from 'next/server';
import { readEnquiriesFromDisk, readDocRequestsFromDisk } from '@/lib/storage';
import { getMongoDatabase } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const ref = String(searchParams.get('ref') || '').trim().toUpperCase();

    if (!ref || ref.length < 6) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your valid NEOM Reference ID (e.g., NEOM-20261101-A84F21).' },
        { status: 400 }
      );
    }

    if (ref.startsWith('NEOM-TEST-') || ref.startsWith('NEOM-DOC-TEST-')) {
      const nowIso = new Date().toISOString();
      const isDocTest = ref.startsWith('NEOM-DOC-TEST-');
      return NextResponse.json({
        ok: true,
        record: {
          reference: ref,
          recordType: isDocTest
            ? 'Test Environment Datasheet / Sample Request'
            : 'Test Environment Verification Enquiry',
          category: isDocTest
            ? 'Technical Documentation (Test Mode)'
            : 'Project Supply / Product Enquiry (Test Mode)',
          brand: 'NEOM Panels',
          subject: 'Isolated Test Submission (Not stored in live CRM)',
          status: isDocTest ? 'pending' : 'received',
          statusSummary:
            'Test Mode Confirmed — End-to-end submission and tracking flow verified without writing to live customer records.',
          createdAt: nowIso,
          updatedAt: nowIso
        }
      });
    }

    let enquiries = readEnquiriesFromDisk();
    let docRequests = readDocRequestsFromDisk();

    try {
      const db = await getMongoDatabase();
      if (db) {
        const mongoEnq = await db.collection('enquiries').findOne({ reference: ref }, { projection: { _id: 0 } });
        if (mongoEnq) enquiries = [mongoEnq];
        const mongoDoc = await db
          .collection('document_requests')
          .findOne({ reference: ref }, { projection: { _id: 0 } });
        if (mongoDoc) docRequests = [mongoDoc];
      }
    } catch (_) {
      // fallback to disk
    }

    const foundEnq = enquiries.find((e) => String(e.reference || '').toUpperCase() === ref);
    if (foundEnq) {
      const statusMap = {
        received: 'Received — Queued for review by the NEOM Panels commercial desk.',
        'in-review': 'In Technical & Commercial Review — Specifications and availability being aligned.',
        quoted: 'Quotation / Response Issued — Our team has shared commercial details via your preferred channel.',
        closed: 'Completed & Archived.'
      };
      const st = (foundEnq.status || 'received').toLowerCase();
      return NextResponse.json({
        ok: true,
        record: {
          reference: foundEnq.reference,
          recordType: 'Business / Product Enquiry',
          category: foundEnq.requirement?.category || 'General Enquiry',
          brand: foundEnq.requirement?.brand || 'NEOM Panels',
          subject: foundEnq.requirement?.applicationProduct || foundEnq.requirement?.category || 'Panel Requirement',
          status: st,
          statusSummary: statusMap[st] || statusMap.received,
          createdAt: foundEnq.createdAt,
          updatedAt: foundEnq.updatedAt || foundEnq.createdAt
        }
      });
    }

    const foundDoc = docRequests.find((d) => String(d.reference || '').toUpperCase() === ref);
    if (foundDoc) {
      const st = (foundDoc.status || 'pending').toLowerCase();
      return NextResponse.json({
        ok: true,
        record: {
          reference: foundDoc.reference,
          recordType: 'Datasheet / Sample Request',
          category: foundDoc.documentCategory || 'Technical Documentation',
          brand: 'NEOM Panels',
          subject: foundDoc.documentTitle,
          status: st,
          statusSummary:
            st === 'sent'
              ? 'Dispatched / Shared — Requested documentation or sample details sent.'
              : 'Pending Review — Assigned to the NEOM Product & Specification Desk.',
          createdAt: foundDoc.createdAt,
          updatedAt: foundDoc.updatedAt || foundDoc.createdAt
        }
      });
    }

    return NextResponse.json(
      {
        ok: false,
        error: 'No enquiry or document request was found matching that Reference ID. Please check the code and try again.'
      },
      { status: 404 }
    );
  } catch (_) {
    return NextResponse.json(
      { ok: false, error: 'Unable to look up enquiry status right now.' },
      { status: 500 }
    );
  }
}
