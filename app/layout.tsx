import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: '和平精英 · AI智能学习平台', description: '和平精英 AI 智能学习平台' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
