import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'A1 Smoke Kings | Houston Smoke Shop', description: 'Visit A1 Smoke Kings on Harwin Drive in Houston, Texas. Explore our in-store selection of tobacco products, cigars, hookah, glass and smoking accessories.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
