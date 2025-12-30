"use client"

import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X, ArrowRight } from "lucide-react"

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, total } = useCart()

  if (items.length === 0) {
    return (
      <main className="min-h-screen py-12">
        <div className="container mx-auto px-6 lg:px-8 max-w-2xl text-center animate-in fade-in zoom-in-95 duration-700">
          <h1 className="text-4xl font-serif font-light mb-4">Tu carrito</h1>
          <p className="text-muted-foreground mb-8">Tu carrito está vacío</p>
          <Button asChild size="lg">
            <Link href="/productos">
              Explorar productos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-6 lg:px-8 max-w-5xl animate-in fade-in duration-700">
        <h1 className="text-4xl md:text-5xl font-serif font-light mb-8">Tu carrito</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4 animate-in slide-in-from-left-8 duration-700 delay-200">
            {items.map((item) => (
              <Card key={item.id} className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex-grow">
                    <div className="flex justify-between mb-2">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="h-8 w-8 flex items-center justify-center border rounded-md hover:bg-muted disabled:opacity-50"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 flex items-center justify-center border rounded-md hover:bg-muted"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="font-medium">${item.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 animate-in slide-in-from-right-8 duration-700 delay-300">
            <Card className="p-6 sticky top-6">
              <h2 className="text-xl font-medium mb-6">Resumen</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${total}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Envío</span>
                  <span>Calculado en checkout</span>
                </div>
                <div className="pt-3 border-t flex justify-between text-lg font-medium">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <Button asChild className="w-full" size="lg">
                <Link href="/checkout">
                  Proceder al pago
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button asChild variant="outline" className="w-full mt-3 bg-transparent" size="lg">
                <Link href="/productos">Seguir comprando</Link>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
