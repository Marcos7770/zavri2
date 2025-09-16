"use client"

import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, User, LogOut } from "lucide-react"
import Link from "next/link"

export function Header() {
  const { customer, logout } = useAuth()
  const { getTotalItems } = useCart()

  return (
    <>
      <header className="bg-gradient-to-b from-card to-muted text-foreground py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="text-4xl">🎂</div>
              <div>
                <h1 className="text-3xl font-bold text-primary">Doce Arte</h1>
                <p className="text-sm text-muted-foreground">Bolos Artesanais</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              {customer ? (
                <>
                  <div className="flex items-center gap-2 text-primary">
                    <User className="w-5 h-5" />
                    <span className="font-medium hidden sm:inline">{customer.name}</span>
                  </div>

                  <Link href="/carrinho">
                    <Button variant="outline" className="relative bg-transparent">
                      <ShoppingCart className="w-5 h-5" />
                      {getTotalItems() > 0 && (
                        <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs">
                          {getTotalItems()}
                        </Badge>
                      )}
                    </Button>
                  </Link>

                  <Link href="/meus-pedidos">
                    <Button variant="ghost">Meus Pedidos</Button>
                  </Link>

                  <Button onClick={logout} variant="ghost">
                    <LogOut className="w-5 h-5" />
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost">Entrar</Button>
                  </Link>
                  <Link href="/cadastro">
                    <Button>Cadastrar</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
