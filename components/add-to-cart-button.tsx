"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { ShoppingCart, Check } from "lucide-react"
import type { Product } from "@/lib/products"

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <Button onClick={handleAddToCart} size="lg" className="w-full md:w-auto" disabled={added}>
      {added ? (
        <>
          <Check className="mr-2 h-5 w-5" />
          Agregado al carrito
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-5 w-5" />
          Agregar al carrito
        </>
      )}
    </Button>
  )
}
