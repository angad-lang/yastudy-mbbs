import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { Metadata } from 'next';
import DynamicPageBuilder from '../components/cms/DynamicPageBuilder';

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const fullPath = `/${resolvedParams.slug.join('/')}`;

  const pageData = await prisma.page.findUnique({
    where: { fullPath, isPublished: true },
    select: { seoTitle: true, seoDescription: true, title: true }
  });

  if (!pageData) return {};

  return {
    title: pageData.seoTitle || pageData.title,
    description: pageData.seoDescription || '',
  };
}

export default async function DynamicCMSPage({ params }: Props) {
  const resolvedParams = await params;
  const fullPath = `/${resolvedParams.slug.join('/')}`;

  const pageData = await prisma.page.findUnique({
    where: { fullPath, isPublished: true },
  });

  if (!pageData) {
    notFound();
  }

  const blocks = pageData.contentBlocks as Array<any> || [];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        <nav className="text-sm font-medium text-slate-500 mb-8 flex items-center space-x-2">
          <a href="/" className="hover:text-naranga transition-colors">Home</a>
          {resolvedParams.slug.map((segment, index) => {
            const isLast = index === resolvedParams.slug.length - 1;
            const path = `/${resolvedParams.slug.slice(0, index + 1).join('/')}`;
            const label = segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            return (
              <span key={path} className="flex items-center space-x-2">
                <span>/</span>
                {isLast ? (
                  <span className="text-slate-900">{label}</span>
                ) : (
                  <a href={path} className="hover:text-naranga transition-colors">{label}</a>
                )}
              </span>
            );
          })}
        </nav>

        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            {pageData.title}
          </h1>
          {pageData.pageType && (
            <span className="inline-block mt-4 px-3 py-1 bg-naranga/10 text-naranga text-sm font-bold rounded-full uppercase tracking-wider">
              {pageData.pageType}
            </span>
          )}
        </header>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <DynamicPageBuilder blocks={blocks} />
        </div>
      </div>
    </div>
  );
}
