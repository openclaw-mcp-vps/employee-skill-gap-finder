import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Employee Skill Gap Finder — Find skill gaps before they hurt productivity',
  description: 'Analyzes job descriptions vs current team skills, identifies training needs, suggests hiring priorities, and tracks skill development for engineering managers and HR directors.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1b1fb95a-ddd9-41e5-af61-b8bbed4c16f1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
