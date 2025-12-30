import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import type { Product } from "@/lib/products"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/productos/${product.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative aspect-square bg-muted overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{product.category}</p>
          <h3 className="text-lg font-medium mb-2 text-balance">{product.name}</h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
          <p className="text-xl font-light">${product.price}</p>
        </div>
      </Card>
    </Link>
  )
}
