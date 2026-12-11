import './../styles/globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Ororaiss — Ringkasan Buku & Tools Random',
  description: 'Blog serbaguni dengan berbagai ringkasan isi buku dan tools random.',
}

const themeInitScript = `(function(){try{var t=localStorage.getItem('ororaiss-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
