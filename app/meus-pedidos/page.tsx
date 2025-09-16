"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { db, type Order } from "@/lib/database"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, CheckCircle, Package, Truck, Star } from "lucide-react"

export default function MeusPedidosPage() {
  const { customer } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    if (customer) {
      const customerOrders = db.getOrdersByCustomer(customer.id)
      setOrders(customerOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
    }
  }, [customer])

  if (!customer) {
    router.push("/login")
    return null
  }

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />
      case "preparing":
        return <Package className="w-4 h-4" />
      case "ready":
        return <Star className="w-4 h-4" />
      case "delivered":
        return <Truck className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusText = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "Pendente"
      case "confirmed":
        return "Confirmado"
      case "preparing":
        return "Preparando"
      case "ready":
        return "Pronto"
      case "delivered":
        return "Entregue"
      default:
        return status
    }
  }

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500"
      case "confirmed":
        return "bg-blue-500"
      case "preparing":
        return "bg-orange-500"
      case "ready":
        return "bg-green-500"
      case "delivered":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR")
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

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center">
        <Card className="w-full max-w-md text-center shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-rose-800 mb-4">Nenhum Pedido</h2>
            <p className="text-rose-600 mb-6">Você ainda não fez nenhum pedido.</p>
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
            <h1 className="text-2xl font-bold text-rose-800">Meus Pedidos</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-rose-800">Pedido #{order.id}</CardTitle>
                    <p className="text-sm text-rose-600 mt-1">Feito em {formatDate(order.createdAt)}</p>
                  </div>
                  <Badge className={`${getStatusColor(order.status)} text-white`}>
                    {getStatusIcon(order.status)}
                    <span className="ml-1">{getStatusText(order.status)}</span>
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Items */}
                <div>
                  <h4 className="font-medium text-rose-800 mb-2">Itens:</h4>
                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-start bg-rose-50 p-3 rounded-lg">
                        <div className="flex-1">
                          <span className="font-medium text-rose-800">{item.product.name}</span>
                          <span className="text-rose-600 ml-2">x{item.quantity}</span>
                          {item.customization && (
                            <p className="text-sm text-rose-600 mt-1">Personalização: {item.customization}</p>
                          )}
                        </div>
                        <span className="font-medium text-rose-800">
                          R$ {(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-rose-50 p-4 rounded-lg">
                  <div>
                    <span className="text-sm font-medium text-rose-700">Data de Entrega:</span>
                    <p className="text-rose-800">{formatDate(order.deliveryDate)}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-rose-700">Pagamento:</span>
                    <p className="text-rose-800">{getPaymentMethodText(order.paymentMethod)}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-rose-700">Total:</span>
                    <p className="text-xl font-bold text-rose-800">R$ {order.total.toFixed(2)}</p>
                  </div>
                </div>

                {/* Notes */}
                {order.notes && (
                  <div>
                    <span className="text-sm font-medium text-rose-700">Observações:</span>
                    <p className="text-rose-600 bg-white p-3 rounded-lg mt-1">{order.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
