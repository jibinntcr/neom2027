import { NextResponse } from 'next/server';
import { listChatLeads, saveChatLead, updateChatLeadStatus } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const leads = await listChatLeads();
    return NextResponse.json({ ok: true, leads });
  } catch (err) {
    return NextResponse.json(
      { ok: false, errors: [err.message || 'Could not load chat leads.'] },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim().slice(0, 100);
    const phone = String(body.phone || '').trim().slice(0, 24);
    const digits = phone.replace(/\D/g, '');

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your name (at least 2 characters).' },
        { status: 400 }
      );
    }
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid 10-digit phone or WhatsApp number.' },
        { status: 400 }
      );
    }

    const language = ['en', 'hi', 'ml'].includes(body.language) ? body.language : 'en';
    const lead = await saveChatLead({
      name,
      phone,
      language,
      message: String(body.message || 'Started chat session').trim(),
      type: 'chat-session',
      source: 'NEOM Assistant Pre-Chat Gate'
    });

    return NextResponse.json({ ok: true, lead, reference: lead.reference }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message || 'Could not save your details right now.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const reference = String(body.reference || '').trim();
    const status = String(body.status || 'contacted').trim();
    if (!reference) {
      return NextResponse.json({ ok: false, errors: ['Reference is required.'] }, { status: 400 });
    }
    const updated = await updateChatLeadStatus(reference, status);
    return NextResponse.json({ ok: true, lead: updated });
  } catch (err) {
    return NextResponse.json(
      { ok: false, errors: [err.message || 'Could not update chat lead.'] },
      { status: 500 }
    );
  }
}
