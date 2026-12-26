import { NextRequest, NextResponse } from 'next/server';
import { getWebsiteContent } from '@/lib/content';
import { saveContactEnquiry } from '@/lib/enquiryStorage';
import { createContactEnquirySchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Invalid JSON request body.',
      },
      { status: 400 }
    );
  }

  const content = getWebsiteContent();
  const formConfig = content.menu.contact.contactForm;

  if (formConfig.isVisible === false) {
    return NextResponse.json(
      {
        success: false,
        error: 'Contact enquiry form is currently unavailable.',
      },
      { status: 403 }
    );
  }

  const schema = createContactEnquirySchema(formConfig);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstIssue = parsed.error.issues[0]?.message || 'Please check the submitted fields.';
    return NextResponse.json(
      {
        success: false,
        error: firstIssue,
        fieldErrors,
      },
      { status: 422 }
    );
  }

  try {
    const record = await saveContactEnquiry(parsed.data);
    return NextResponse.json(
      {
        success: true,
        data: {
          ...parsed.data,
          id: record.id,
          referenceNumber: record.referenceNumber,
          status: record.status,
          submittedAt: record.submittedAt,
          persisted: record.persisted,
          persistenceMode: record.persistenceMode,
          persistenceNotice: record.persistenceNotice,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to send your message at this time. Please try again later.',
      },
      { status: 500 }
    );
  }
}
