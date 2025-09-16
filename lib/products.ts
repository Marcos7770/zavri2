export interface Product {
  id: string
  name: string
  price: number
  image: string
  description?: string
}

const STORAGE_KEY = "zavri_products"

export const defaultProducts: Product[] = [
  {
    id: "1",
    name: "Body Marrom",
    price: 79.9,
    image: "/images/body-marrom.jpg",
    description: "Body elegante na cor marrom",
  },
  {
    id: "2",
    name: "Body Vermelho",
    price: 99.9,
    image: "/images/body-vermelho.jpg",
    description: "Body sofisticado na cor vermelha",
  },
  {
    id: "3",
    name: "Cropped Preto",
    price: 59.9,
    image: "/images/cropped-preto.png",
    description: "Cropped moderno na cor preta",
  },
]

export function getProducts(): Product[] {
  if (typeof window === "undefined") return defaultProducts

  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }

  // Initialize with default products
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts))
  return defaultProducts
}

export function saveProducts(products: Product[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function addProduct(product: Omit<Product, "id">): Product {
  const products = getProducts()
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
  }

  const updatedProducts = [...products, newProduct]
  saveProducts(updatedProducts)
  return newProduct
}

export function updateProduct(id: string, updates: Partial<Product>): void {
  const products = getProducts()
  const updatedProducts = products.map((p) => (p.id === id ? { ...p, ...updates } : p))
  saveProducts(updatedProducts)
}

export function deleteProduct(id: string): void {
  const products = getProducts()
  const updatedProducts = products.filter((p) => p.id !== id)
  saveProducts(updatedProducts)
}
