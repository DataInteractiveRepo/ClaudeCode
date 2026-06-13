import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'RoomViz AI — App',
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-gray-50">{children}</div>
}
