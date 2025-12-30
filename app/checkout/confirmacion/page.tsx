import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ConfirmacionPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-6 lg:px-8 max-w-2xl animate-in fade-in zoom-in-95 duration-700">
        <Card className="p-12 text-center">
          <div className="flex justify-center mb-6 animate-in zoom-in-50 duration-700 delay-300">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-light mb-4 animate-in fade-in duration-700 delay-500">
            ¡Pedido confirmado!
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed animate-in fade-in duration-700 delay-700">
            Gracias por tu compra. Tu apoyo hace posible nuestra misión de servicio y transformación comunitaria.
          </p>

          <div className="bg-muted/50 rounded-lg p-6 mb-8 animate-in slide-in-from-bottom-4 duration-700 delay-900">
            <p className="text-sm text-muted-foreground mb-2">Número de pedido</p>
            <p className="text-xl font-mono">#DEMO-{Date.now().toString().slice(-6)}</p>
          </div>

          <p className="text-muted-foreground mb-8 animate-in fade-in duration-700 delay-1000">
            Recibirás un correo electrónico con los detalles de tu pedido y la información de seguimiento.
          </p>

          <div className="flex gap-4 justify-center flex-wrap animate-in fade-in duration-700 delay-1000">
            <Button asChild size="lg">
              <Link href="/productos">Seguir comprando</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Volver al inicio</Link>
            </Button>
          </div>
        </Card>
      </div>
    </main>
  )
}
