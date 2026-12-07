import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'MegaConnect Ai | Mega College', description: 'The academic workspace for Mega College.' }
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>
}
