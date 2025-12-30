"use client"

import type React from "react"

import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { redirect } from "next/navigation"
import { useState } from "react"

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  if (items.length === 0 && !isProcessing) {
    redirect("/productos")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    clearCart()
    redirect("/checkout/confirmacion")
  }

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-6 lg:px-8 max-w-5xl animate-in fade-in duration-700">
        <h1 className="text-4xl md:text-5xl font-serif font-light mb-8">Finalizar compra</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8 animate-in slide-in-from-left-8 duration-700 delay-200">
              {/* Contact Information */}
              <Card className="p-6">
                <h2 className="text-xl font-medium mb-6">Información de contacto</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required />
                  </div>
                </div>
              </Card>

              {/* Shipping Information */}
              <Card className="p-6">
                <h2 className="text-xl font-medium mb-6">Información de envío</h2>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nombre</Label>
                      <Input id="firstName" required />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Apellido</Label>
                      <Input id="lastName" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Dirección</Label>
                    <Input id="address" required />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">Ciudad</Label>
                      <Input id="city" required />
                    </div>
                    <div>
                      <Label htmlFor="state">Estado/Provincia</Label>
                      <Input id="state" required />
                    </div>
                    <div>
                      <Label htmlFor="zip">Código Postal</Label>
                      <Input id="zip" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" type="tel" required />
                  </div>
                </div>
              </Card>

              {/* Payment Information */}
              <Card className="p-6">
                <h2 className="text-xl font-medium mb-6">Información de pago</h2>
                <div className="bg-muted/50 border border-border rounded-lg p-6 text-center">
                  <p className="text-muted-foreground">
                    La integración de pagos se configurará próximamente. Por ahora, este es un demo del flujo de
                    checkout.
                  </p>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1 animate-in slide-in-from-right-8 duration-700 delay-300">
              <Card className="p-6 sticky top-6">
                <h2 className="text-xl font-medium mb-6">Tu pedido</h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} × {item.quantity}
                      </span>
                      <span>${item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${total}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Envío</span>
                    <span>$0</span>
                  </div>
                  <div className="pt-3 border-t flex justify-between text-lg font-medium">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                </div>

                <Button type="submit" className="w-full mt-6" size="lg" disabled={isProcessing}>
                  {isProcessing ? "Procesando..." : "Completar pedido"}
                </Button>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </main>
  )
}
