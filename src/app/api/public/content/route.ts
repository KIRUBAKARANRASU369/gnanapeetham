
import { NextResponse } from 'next/server';
import { getWebsiteContent } from '@/lib/content';

export const dynamic = 'force-static';
export const revalidate = false;

export async function GET() {
  try {
    const content = getWebsiteContent();

    return NextResponse.json(
      {
        success: true,
        data: content,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to load website content.',
      },
      { status: 500 }
    );
  }
}
