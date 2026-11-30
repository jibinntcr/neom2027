import { NextResponse } from 'next/server';
import { listChatLeads, updateChatLeadStatus } from '@/lib/storage';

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
