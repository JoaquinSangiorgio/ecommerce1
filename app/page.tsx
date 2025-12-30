import { Button } from "@/components/ui/button"
import { ProductGrid } from "@/components/product-grid"
import { HeroCarousel } from "@/components/hero-carousel"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden animate-in fade-in duration-700">
        <HeroCarousel />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background z-10" />
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl text-center relative z-20 animate-in slide-in-from-bottom-8 duration-1000 delay-300">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light tracking-tight text-balance mb-6">
            Propósito en cada compra
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed text-pretty">
            Cada artículo que adquieres contribuye directamente a nuestra misión de servicio y transformación
            comunitaria
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg" className="text-base">
              <Link href="/productos">
                Explorar productos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
              <Link href="/nosotros">Nuestra misión</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted/30 animate-in fade-in duration-700 delay-500">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-4">Productos destacados</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Selección curada de artículos con propósito</p>
          </div>
          <ProductGrid featured />
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-light mb-6">Comercio con propósito</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Cada compra apoya directamente nuestros programas de alcance comunitario, educación y servicio. No solo
            adquieres productos de calidad, sino que te conviertes en parte activa de nuestra misión de transformación
            social.
          </p>
          <Button asChild variant="outline" size="lg">
            <Link href="/nosotros">Conocer más</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
