import './globals.css';
import type { ReactNode } from 'react';
export const metadata = { title: 'Attendance | Training Institute', description: 'Training institute attendance overview' };
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
