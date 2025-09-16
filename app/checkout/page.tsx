"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { db } from "@/lib/database"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, CreditCard, Smartphone, DollarSign } from "lucide-react"

export default function CheckoutPage() {
  const { customer } = useAuth()
  const { items, getTotalPrice, clearCart } = useCart()
  const router = useRouter()

  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card" | "cash">("pix")
  const [deliveryDate, setDeliveryDate] = useState("")
  const [notes, setNotes] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  if (!customer || items.length === 0) {
    router.push("/produtos")
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      // Create order
      const order = db.createOrder({
        customerId: customer.id,
        items,
        total: getTotalPrice(),
        status: "pending",
        paymentMethod,
        deliveryDate,
        notes,
      })

      // Clear cart
      clearCart()

      // Redirect to success page
      router.push(`/pedido-confirmado?orderId=${order.id}`)
    } catch (error) {
      console.error("Erro ao processar pedido:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split("T")[0]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button onClick={() => router.push("/carrinho")} variant="ghost" className="text-rose-700 hover:bg-rose-50">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Button>
            <h1 className="text-2xl font-bold text-rose-800">Finalizar Pedido</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-rose-800">Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-medium text-rose-800">{item.product.name}</h4>
                    <p className="text-sm text-rose-600">Quantidade: {item.quantity}</p>
                    {item.customization && (
                      <p className="text-sm text-rose-600 bg-rose-50 p-2 rounded mt-1">{item.customization}</p>
                    )}
                  </div>
                  <span className="font-medium text-rose-800">
                    R$ {(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <div className="border-t border-rose-200 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-rose-800">
                  <span>Total:</span>
                  <span>R$ {getTotalPrice().toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-rose-800">Dados do Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Customer Info */}
                <div className="space-y-2">
                  <Label className="text-rose-700 font-medium">Cliente</Label>
                  <div className="bg-rose-50 p-3 rounded-lg">
                    <p className="font-medium text-rose-800">{customer.name}</p>
                    <p className="text-sm text-rose-600">{customer.email}</p>
                    <p className="text-sm text-rose-600">{customer.phone}</p>
                    <p className="text-sm text-rose-600">{customer.address}</p>
                  </div>
                </div>

                {/* Delivery Date */}
                <div className="space-y-2">
                  <Label htmlFor="deliveryDate" className="text-rose-700 font-medium">
                    Data de Entrega *
                  </Label>
                  <Input
                    id="deliveryDate"
                    type="date"
                    required
                    min={getMinDate()}
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                  />
                </div>

                {/* Payment Method */}
                <div className="space-y-3">
                  <Label className="text-rose-700 font-medium">Forma de Pagamento *</Label>
                  <RadioGroup value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                    <div className="flex items-center space-x-2 p-3 border border-rose-200 rounded-lg hover:bg-rose-50">
                      <RadioGroupItem value="pix" id="pix" />
                      <Label htmlFor="pix" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Smartphone className="w-5 h-5 text-green-600" />
                        <div>
                          <div className="font-medium text-rose-800">PIX</div>
                          <div className="text-sm text-rose-600">Pagamento instantâneo</div>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2 p-3 border border-rose-200 rounded-lg hover:bg-rose-50">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                        <CreditCard className="w-5 h-5 text-blue-600" />
                        <div>
                          <div className="font-medium text-rose-800">Cartão de Crédito/Débito</div>
                          <div className="text-sm text-rose-600">Parcelamento disponível</div>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2 p-3 border border-rose-200 rounded-lg hover:bg-rose-50">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer flex-1">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <div>
                          <div className="font-medium text-rose-800">Dinheiro</div>
                          <div className="text-sm text-rose-600">Pagamento na entrega</div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-rose-700 font-medium">
                    Observações (opcional)
                  </Label>
                  <Textarea
                    id="notes"
                    placeholder="Alguma observação especial sobre o pedido..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="border-rose-200 focus:border-rose-400 focus:ring-rose-400"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-medium py-3 text-lg"
                >
                  {isProcessing ? "Processando..." : "Confirmar Pedido"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
