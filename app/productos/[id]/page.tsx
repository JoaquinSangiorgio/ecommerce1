import { Button } from "@/components/ui/button"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { getProductById, getAllProducts } from "@/lib/products"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export async function generateStaticParams() {
  const products = getAllProducts()
  return products.map((product) => ({
    id: product.id,
  }))
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id)

  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-6 lg:px-8 animate-in fade-in duration-700">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/productos">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a productos
          </Link>
        </Button>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Image */}
          <div className="relative aspect-square bg-muted rounded-lg overflow-hidden animate-in zoom-in-95 duration-700 delay-200">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col animate-in slide-in-from-right-8 duration-700 delay-300">
            <div className="mb-6">
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{product.category}</p>
              <h1 className="text-4xl md:text-5xl font-serif font-light mb-4">{product.name}</h1>
              <p className="text-3xl font-light">${product.price}</p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{product.description}</p>

            <AddToCartButton product={product} />

            <div className="mt-12 pt-8 border-t">
              <h3 className="font-medium mb-4">Tu impacto</h3>
              <p className="text-muted-foreground leading-relaxed">
                Con esta compra, contribuyes directamente a nuestros programas comunitarios y proyectos de
                transformación social. Cada artículo vendido apoya nuestra misión de servicio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
