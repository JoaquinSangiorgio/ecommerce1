import { Card } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-6 lg:px-8 max-w-4xl animate-in fade-in duration-700">
        <div className="text-center mb-16 animate-in slide-in-from-top-4 duration-700 delay-200">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-6 text-balance">Nuestra misión</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Transformando vidas a través del servicio, la educación y el compromiso comunitario
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-16 animate-in fade-in duration-700 delay-300">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Somos una organización religiosa dedicada a marcar una diferencia tangible en nuestra comunidad. Cada
            producto que ofrecemos es más que un simple artículo: es una oportunidad para participar activamente en
            nuestra misión de transformación social.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Los fondos recaudados a través de esta tienda apoyan directamente nuestros programas de alcance comunitario,
            iniciativas educativas y proyectos de servicio que impactan positivamente las vidas de quienes más lo
            necesitan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 animate-in fade-in duration-700 delay-500">
          <Card className="p-8 text-center animate-in fade-in duration-700 delay-600">
            <h3 className="text-2xl font-serif font-light mb-3">Servicio</h3>
            <p className="text-muted-foreground">
              Programas de apoyo y asistencia para familias y personas en necesidad
            </p>
          </Card>

          <Card className="p-8 text-center animate-in fade-in duration-700 delay-700">
            <h3 className="text-2xl font-serif font-light mb-3">Educación</h3>
            <p className="text-muted-foreground">
              Iniciativas de formación y desarrollo personal para toda la comunidad
            </p>
          </Card>

          <Card className="p-8 text-center animate-in fade-in duration-700 delay-800">
            <h3 className="text-2xl font-serif font-light mb-3">Comunidad</h3>
            <p className="text-muted-foreground">
              Espacios de encuentro y apoyo mutuo que fortalecen nuestro tejido social
            </p>
          </Card>
        </div>

        <div className="bg-muted/30 rounded-lg p-8 md:p-12 text-center animate-in zoom-in-95 duration-700 delay-700">
          <h2 className="text-2xl md:text-3xl font-serif font-light mb-4">Tu compra, nuestro impacto</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Cada artículo adquirido se convierte en alimentos para familias necesitadas, materiales educativos para
            niños, y recursos para nuestros programas de transformación comunitaria. Gracias por ser parte del cambio.
          </p>
        </div>
      </div>
    </main>
  )
}
