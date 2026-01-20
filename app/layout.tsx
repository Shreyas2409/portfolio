import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Shreyas Hosadurga | Software Engineer',
    description: 'Software Engineer at Frugal Innovation Hub, SCU. Building scalable backend systems, cloud-native applications, and AI-powered solutions.',
    keywords: ['Shreyas Hosadurga', 'Software Engineer', 'Frugal Innovation Hub', 'SCU', 'Full Stack', 'AI', 'Machine Learning', 'Backend'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
