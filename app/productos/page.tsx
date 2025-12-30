import { ProductGrid } from "@/components/product-grid"

export default function ProductsPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-6 lg:px-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4">Todos los productos</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Explora nuestra colección completa de artículos con propósito
          </p>
        </div>
        <div className="animate-in fade-in duration-700 delay-300">
          <ProductGrid />
        </div>
      </div>
    </main>
  )
}
