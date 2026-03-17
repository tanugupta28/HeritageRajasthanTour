import './globals.css'

export const metadata = {
  title: 'Travel Website',
  description: 'Best travel packages and destinations',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}