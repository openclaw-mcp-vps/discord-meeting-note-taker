import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Meeting Note Taker — Auto-generate meeting notes from voice channels',
  description: 'Records Discord voice calls, transcribes conversations, and generates structured meeting notes with action items and decisions. Perfect for remote teams and Discord communities.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e5e44d43-e709-4e03-b14e-fe190e596c54"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
