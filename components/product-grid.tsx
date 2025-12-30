import { ProductCard } from "@/components/product-card"
import { getAllProducts } from "@/lib/products"

export function ProductGrid({ featured }: { featured?: boolean }) {
  const products = getAllProducts()
  const displayProducts = featured ? products.slice(0, 3) : products

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {displayProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
