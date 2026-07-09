import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Yastudy Admin CMS',
  description: 'Admin dashboard for Yastudy',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      {children}
    </div>
  );
}
