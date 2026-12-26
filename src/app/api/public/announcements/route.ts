
import { NextResponse } from 'next/server';
import { getActiveAnnouncements, getWebsiteContent } from '@/lib/content';

export const dynamic = 'force-static';
export const revalidate = false;

export async function GET() {
  try {
    const content = getWebsiteContent();
    const items = getActiveAnnouncements(new Date(), content);

    return NextResponse.json(
      {
        success: true,
        isVisible: content.menu.home.announcements.isVisible !== false,
        items,
        total: items.length,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to load active announcements.',
      },
      { status: 500 }
    );
  }
}
