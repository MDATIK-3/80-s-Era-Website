import './global.css'
import Nav from './components/Nav'
import Footer from './components/Footer'

export const metadata = {
  title: 'Modish 1969',
  description: 'A 60s inspired responsive one-page site built with Next.js and Tailwind',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}