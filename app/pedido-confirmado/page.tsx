"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { db, type Order } from "@/lib/database"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Phone } from "lucide-react"

export default function PedidoConfirmadoPage() {
  const { customer } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    if (orderId) {
      const orders = db.getAllOrders()
      const foundOrder = orders.find((o) => o.id === orderId)
      setOrder(foundOrder || null)
    }
  }, [orderId])

  if (!customer) {
    router.push("/login")
    return null
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center">
        <Card className="w-full max-w-md text-center shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-rose-800 mb-4">Pedido não encontrado</h2>
            <Button
              onClick={() => router.push("/produtos")}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
            >
              Voltar aos Produtos
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const getPaymentMethodText = (method: string) => {
    switch (method) {
      case "pix":
        return "PIX"
      case "card":
        return "Cartão"
      case "cash":
        return "Dinheiro"
      default:
        return method
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <CardTitle className="text-2xl font-bold text-rose-800">Pedido Confirmado!</CardTitle>
            <p className="text-rose-600">Seu pedido foi recebido e está sendo processado</p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Order Info */}
            <div className="bg-rose-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-rose-800">Número do Pedido:</span>
                <span className="font-bold text-rose-800">#{order.id}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-rose-800">Status:</span>
                <Badge className="bg-yellow-500 text-white">
                  <Clock className="w-4 h-4 mr-1" />
                  Pendente
                </Badge>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-rose-800">Data de Entrega:</span>
                <span className="font-bold text-rose-800">{formatDate(order.deliveryDate)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-rose-800">Forma de Pagamento:</span>
                <span className="font-bold text-rose-800">{getPaymentMethodText(order.paymentMethod)}</span>
              </div>
            </div>

            {/* Items */}
            <div>
              <h3 className="font-semibold text-rose-800 mb-3">Itens do Pedido:</h3>
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-start bg-white p-3 rounded-lg border border-rose-100"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-rose-800">{item.product.name}</h4>
                      <p className="text-sm text-rose-600">Quantidade: {item.quantity}</p>
                      {item.customization && (
                        <p className="text-sm text-rose-600 mt-1">
                          <strong>Personalização:</strong> {item.customization}
                        </p>
                      )}
                    </div>
                    <span className="font-medium text-rose-800">
                      R$ {(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total */}
            <div className="bg-rose-100 p-4 rounded-lg">
              <div className="flex justify-between items-center text-xl font-bold text-rose-800">
                <span>Total:</span>
                <span>R$ {order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Notes */}
            {order.notes && (
              <div>
                <h3 className="font-semibold text-rose-800 mb-2">Observações:</h3>
                <p className="text-rose-600 bg-rose-50 p-3 rounded-lg">{order.notes}</p>
              </div>
            )}

            {/* Contact Info */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-800">Contato da Confeitaria</span>
              </div>
              <p className="text-blue-700">
                Em caso de dúvidas, entre em contato conosco pelo WhatsApp: (11) 96523-4378
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                onClick={() => router.push("/produtos")}
                variant="outline"
                className="flex-1 border-rose-200 text-rose-700 hover:bg-rose-50"
              >
                Fazer Novo Pedido
              </Button>
              <Button
                onClick={() => router.push("/meus-pedidos")}
                className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600"
              >
                Meus Pedidos
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
