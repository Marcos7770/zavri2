"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react"
import Image from "next/image"

export default function CarrinhoPage() {
  const { customer } = useAuth()
  const { items, updateQuantity, removeFromCart, getTotalPrice, getTotalItems } = useCart()
  const router = useRouter()

  if (!customer) {
    router.push("/login")
    return null
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center">
        <Card className="w-full max-w-md text-center shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-rose-800 mb-4">Carrinho Vazio</h2>
            <p className="text-rose-600 mb-6">Adicione alguns bolos deliciosos ao seu carrinho!</p>
            <Button
              onClick={() => router.push("/produtos")}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
            >
              Ver Produtos
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button onClick={() => router.push("/produtos")} variant="ghost" className="text-rose-700 hover:bg-rose-50">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Button>
            <h1 className="text-2xl font-bold text-rose-800">Meu Carrinho</h1>
            <Badge className="bg-rose-500 text-white">
              {getTotalItems()} {getTotalItems() === 1 ? "item" : "itens"}
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {items.map((item) => (
            <Card key={item.product.id} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                    <Image
                      src={item.product.image || "/placeholder.svg"}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-rose-800">{item.product.name}</h3>
                    <p className="text-rose-600 text-sm mb-2">{item.product.description}</p>

                    {item.customization && (
                      <div className="bg-rose-50 p-3 rounded-lg mb-3">
                        <p className="text-sm text-rose-700">
                          <strong>Personalização:</strong> {item.customization}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          variant="outline"
                          size="sm"
                          className="border-rose-200 text-rose-700 hover:bg-rose-50"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>

                        <span className="font-medium text-rose-800 min-w-[2rem] text-center">{item.quantity}</span>

                        <Button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          variant="outline"
                          size="sm"
                          className="border-rose-200 text-rose-700 hover:bg-rose-50"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-xl font-bold text-rose-800">
                          R$ {(item.product.price * item.quantity).toFixed(2)}
                        </span>

                        <Button
                          onClick={() => removeFromCart(item.product.id)}
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Total */}
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-rose-800">Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center text-2xl font-bold text-rose-800 mb-6">
                <span>Total:</span>
                <span>R$ {getTotalPrice().toFixed(2)}</span>
              </div>

              <Button
                onClick={() => router.push("/checkout")}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-medium py-3 text-lg"
              >
                Finalizar Pedido
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
