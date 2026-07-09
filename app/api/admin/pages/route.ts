import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const pages = await prisma.page.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        fullPath: true,
        pageType: true,
        isPublished: true,
        updatedAt: true,
      }
    });
    return NextResponse.json(pages);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, slug, fullPath, parentPath, pageType, seoTitle, seoDescription, contentBlocks, isPublished } = body;

    if (!title || !slug || !fullPath) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const existingPage = await prisma.page.findUnique({
      where: { fullPath }
    });

    if (existingPage) {
      return NextResponse.json({ error: 'A page with this exact full URL path already exists' }, { status: 400 });
    }

    const page = await prisma.page.create({
      data: {
        title,
        slug,
        fullPath,
        parentPath: parentPath || null,
        pageType: pageType || 'LandingPage',
        seoTitle: seoTitle || '',
        seoDescription: seoDescription || '',
        contentBlocks: contentBlocks || [],
        isPublished: isPublished ?? true,
      }
    });

    return NextResponse.json(page, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
