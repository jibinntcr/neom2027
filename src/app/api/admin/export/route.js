import { NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import {
  listEnquiries,
  listChatLeads,
  listDocRequests,
  listNewsletterSubscribers
} from '@/lib/storage';

export const dynamic = 'force-dynamic';

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  } catch (_) {
    return String(iso);
  }
}

function buildWorksheet(rows, emptyColumns) {
  const data = rows.length > 0 ? rows : [Object.fromEntries(emptyColumns.map((c) => [c, '']))];
  const ws = XLSX.utils.json_to_sheet(data);
  const cols = Object.keys(data[0] || {}).map((key) => {
    const maxLen = Math.max(
      key.length,
      ...data.map((r) => String(r[key] ?? '').length)
    );
    return { wch: Math.min(Math.max(maxLen + 3, 14), 52) };
  });
  ws['!cols'] = cols;
  return ws;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = (searchParams.get('type') || 'all').toLowerCase();
    const dateStamp = new Date().toISOString().slice(0, 10);

    const [enquiries, chatLeads, docRequests, subscribers] = await Promise.all([
      type === 'all' || type === 'enquiries' ? listEnquiries() : Promise.resolve([]),
      type === 'all' || type === 'chat-leads' ? listChatLeads() : Promise.resolve([]),
      type === 'all' || type === 'doc-requests' ? listDocRequests() : Promise.resolve([]),
      type === 'all' || type === 'subscribers' ? listNewsletterSubscribers() : Promise.resolve([])
    ]);

    const enquiryRows = enquiries.map((e) => ({
      Reference: e.reference || '',
      Status: e.status || 'received',
      Name: e.contact?.name || '',
      Organisation: e.contact?.organisation || '',
      Email: e.contact?.email || '',
      Phone: e.contact?.phone || '',
      Category: e.requirement?.category || '',
      Brand: e.requirement?.brand || '',
      'Product Family': e.requirement?.productFamily || '',
      'Thickness / Size': e.requirement?.thickness || '',
      Quantity: e.requirement?.quantity || '',
      Destination: e.requirement?.destination || '',
      Description: e.requirement?.description || '',
      'Admin Notes': e.adminNotes || '',
      'Submitted At (IST)': formatDate(e.createdAt)
    }));

    const chatRows = chatLeads.map((c) => ({
      Reference: c.reference || '',
      'Visitor Name': c.name || '',
      Phone: c.phone || '',
      Type: c.type === 'chat-query' ? 'Chatbot Question' : 'Chat Lead',
      'Visitor Messages': c.message || '',
      'Topic / Category': c.replyCategory || '',
      Status: c.status || 'new',
      Source: c.source || 'NEOM Assistant',
      'Captured At (IST)': formatDate(c.createdAt)
    }));

    const docRows = docRequests.map((d) => ({
      Reference: d.reference || '',
      Status: d.status || 'pending',
      'Requester Name': d.contact?.name || '',
      Organisation: d.contact?.organisation || '',
      Email: d.contact?.email || '',
      'Requested Document': d.documentTitle || '',
      Category: d.documentCategory || '',
      'Application Scope': d.applicationScope || '',
      'Requested At (IST)': formatDate(d.createdAt)
    }));

    const subRows = subscribers.map((s) => ({
      Email: s.email || '',
      Name: s.name || '',
      Company: s.company || '',
      Interest: s.interest || 'General Updates',
      'Source Page': s.sourcePage || '/',
      'Subscribed At (IST)': formatDate(s.subscribedAt)
    }));

    const wb = XLSX.utils.book_new();
    let filename = `neom-panels-all-data-${dateStamp}.xlsx`;

    if (type === 'enquiries') {
      filename = `neom-enquiries-${dateStamp}.xlsx`;
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(enquiryRows, [
          'Reference', 'Status', 'Name', 'Organisation', 'Email', 'Phone',
          'Category', 'Brand', 'Destination', 'Description', 'Submitted At (IST)'
        ]),
        'User Enquiries'
      );
    } else if (type === 'chat-leads') {
      filename = `neom-chatbot-leads-${dateStamp}.xlsx`;
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(chatRows, [
          'Reference', 'Type', 'Phone', 'Visitor Message', 'Topic / Category', 'Status', 'Captured At (IST)'
        ]),
        'Chatbot Leads'
      );
    } else if (type === 'doc-requests') {
      filename = `neom-document-requests-${dateStamp}.xlsx`;
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(docRows, [
          'Reference', 'Status', 'Requester Name', 'Organisation', 'Email', 'Requested Document', 'Requested At (IST)'
        ]),
        'Document Requests'
      );
    } else if (type === 'subscribers') {
      filename = `neom-subscribers-${dateStamp}.xlsx`;
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(subRows, ['Email', 'Name', 'Company', 'Interest', 'Subscribed At (IST)']),
        'Subscribers'
      );
    } else {
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(enquiryRows, [
          'Reference', 'Status', 'Name', 'Organisation', 'Email', 'Phone',
          'Category', 'Brand', 'Destination', 'Description', 'Submitted At (IST)'
        ]),
        'User Enquiries'
      );
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(chatRows, [
          'Reference', 'Type', 'Phone', 'Visitor Message', 'Topic / Category', 'Status', 'Captured At (IST)'
        ]),
        'Chatbot Leads'
      );
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(docRows, [
          'Reference', 'Status', 'Requester Name', 'Organisation', 'Email', 'Requested Document', 'Requested At (IST)'
        ]),
        'Document Requests'
      );
      XLSX.utils.book_append_sheet(
        wb,
        buildWorksheet(subRows, ['Email', 'Name', 'Company', 'Interest', 'Subscribed At (IST)']),
        'Subscribers'
      );
    }

    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store'
      }
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message || 'Could not generate Excel export.' },
      { status: 500 }
    );
  }
}
