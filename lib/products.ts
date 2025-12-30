export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

const products: Product[] = [
  {
    id: "1",
    name: "Camiseta Esencial",
    description: "Camiseta de algodón orgánico con diseño minimalista. Cómoda, versátil y con propósito.",
    price: 35,
    image: "/minimalist-white-t-shirt.png",
    category: "Indumentaria",
  },
  {
    id: "2",
    name: "Sudadera Clásica",
    description: "Sudadera premium de mezcla de algodón. Perfecta para cualquier ocasión.",
    price: 65,
    image: "/minimalist-beige-hoodie.jpg",
    category: "Indumentaria",
  },
  {
    id: "3",
    name: "Tote Bag",
    description: "Bolsa de lona resistente y sostenible. Ideal para el día a día.",
    price: 25,
    image: "/minimalist-canvas-tote-bag.jpg",
    category: "Accesorios",
  },
  {
    id: "4",
    name: "Gorra Minimalista",
    description: "Gorra de algodón con diseño limpio y atemporal.",
    price: 30,
    image: "/minimalist-beige-baseball-cap.jpg",
    category: "Accesorios",
  },
  {
    id: "5",
    name: "Botella Térmica",
    description: "Botella de acero inoxidable que mantiene tus bebidas frías o calientes.",
    price: 40,
    image: "/minimalist-stainless-steel-water-bottle.jpg",
    category: "Lifestyle",
  },
  {
    id: "6",
    name: "Diario de Reflexión",
    description: "Cuaderno de papel reciclado para momentos de introspección y gratitud.",
    price: 20,
    image: "/minimalist-linen-journal-notebook.jpg",
    category: "Lifestyle",
  },
]

export function getAllProducts(): Product[] {
  return products
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}
