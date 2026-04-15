import Header from '@/components/header'
import Hero from '@/components/hero'
import Productos from '@/components/productos'
import Servicios from '@/components/servicios'
import Ubicacion from '@/components/ubicacion'
import Contacto from '@/components/contacto'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Productos />
      <Servicios />
      <Ubicacion />
      <Contacto />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
