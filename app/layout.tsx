import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '@sandylib27/react-ag-datatable/styles.css';
import './globals.css';
import { DashboardSidebar } from '@/features/dashboard/ui/layout/DashboardSidebar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Dashboard Page Pattern',
  description: 'CLI-ready management page pattern for Next.js dashboards',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full flex">
        <DashboardSidebar />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </body>
    </html>
  );
}
