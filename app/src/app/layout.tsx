import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RoomViz AI — From Floor Plan to Client-Approved Colour Palette',
  description:
    'The only colour visualization tool built for colour consultants and interior designers. Generate photorealistic room renders with exact paint colours from architectural plans — before the first wall is painted.',
  keywords: [
    'colour consultant software',
    'interior design colour visualizer',
    'AI room visualizer floor plan',
    'paint colour visualization',
    'interior design AI tool',
    'colour consultation software',
  ],
  openGraph: {
    title: 'RoomViz AI — From Floor Plan to Client-Approved Colour Palette',
    description:
      'Generate photorealistic room renders with exact paint colours from architectural plans. No existing room required.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-brand-50 text-gray-900 antialiased">{children}</body>
    </html>
  )
}
