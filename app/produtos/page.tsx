"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { db } from "@/lib/database"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ShoppingCart, User, LogOut } from "lucide-react"
import Image from "next/image"

export default function ProdutosPage() {
  const { customer, logout } = useAuth()
  const { addToCart, getTotalItems } = useCart()
  const router = useRouter()
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [customization, setCustomization] = useState("")
  const [quantity, setQuantity] = useState(1)

  const products = db.getProducts()

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (product) {
      addToCart(product, quantity, customization)
      setSelectedProduct(null)
      setCustomization("")
      setQuantity(1)
    }
  }

  if (!customer) {
    router.push("/login")
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-rose-800">Doce Encanto</h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-rose-700">
                <User className="w-5 h-5" />
                <span className="font-medium">{customer.name}</span>
              </div>

              <Button
                onClick={() => router.push("/carrinho")}
                variant="outline"
                className="relative border-rose-200 text-rose-700 hover:bg-rose-50"
              >
                <ShoppingCart className="w-5 h-5" />
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs">{getTotalItems()}</Badge>
                )}
              </Button>

              <Button onClick={logout} variant="ghost" className="text-rose-700 hover:bg-rose-50">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
              <div className="relative h-64">
                <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              </div>

              <CardHeader>
                <CardTitle className="text-rose-800">{product.name}</CardTitle>
                <CardDescription className="text-rose-600">{product.description}</CardDescription>
                <div className="text-2xl font-bold text-rose-800">R$ {product.price.toFixed(2)}</div>
              </CardHeader>

              <CardContent>
                {selectedProduct === product.id ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="quantity" className="text-rose-700">
                        Quantidade
                      </Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Number.parseInt(e.target.value) || 1)}
                        className="border-rose-200 focus:border-rose-400"
                      />
                    </div>

                    <div>
                      <Label htmlFor="customization" className="text-rose-700">
                        Personalização (opcional)
                      </Label>
                      <Textarea
                        id="customization"
                        placeholder="Descreva como gostaria que o bolo fosse personalizado..."
                        value={customization}
                        onChange={(e) => setCustomization(e.target.value)}
                        className="border-rose-200 focus:border-rose-400"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleAddToCart(product.id)}
                        className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
                      >
                        Adicionar ao Carrinho
                      </Button>
                      <Button
                        onClick={() => setSelectedProduct(null)}
                        variant="outline"
                        className="border-rose-200 text-rose-700"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    onClick={() => setSelectedProduct(product.id)}
                    className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
                  >
                    Personalizar e Comprar
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
