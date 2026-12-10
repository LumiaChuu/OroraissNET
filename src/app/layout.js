import './../styles/globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Ororaiss — Ringkasan Buku & Tools Random',
  description: 'Blog serbaguni dengan berbagai ringkasan isi buku dan tools random.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
