import { NextRequest, NextResponse } from 'next/server';
import { getWebsiteContent } from '@/lib/content';
import { saveAdmissionEnquiry } from '@/lib/enquiryStorage';
import { createAdmissionEnquirySchema } from '@/lib/validation';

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
  const formConfig = content.menu.admission.enquiryForm;

  if (formConfig.isVisible === false) {
    return NextResponse.json(
      {
        success: false,
        error: 'Admissions enquiry form is currently closed.',
      },
      { status: 403 }
    );
  }

  const schema = createAdmissionEnquirySchema(formConfig);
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
    const record = await saveAdmissionEnquiry(parsed.data);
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
        error: 'Unable to process admission enquiry at this time. Please try again later.',
      },
      { status: 500 }
    );
  }
}
