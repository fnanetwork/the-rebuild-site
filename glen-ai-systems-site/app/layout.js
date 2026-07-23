import './globals.css'

export const metadata = {
  title: 'Why I Recommend AI Systems Society | Glen Murray',
  description: 'My honest breakdown of Zach Crawford’s AI Systems Society and why I believe it is different from another online course.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
