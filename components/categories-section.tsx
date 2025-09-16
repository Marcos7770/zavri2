"use client"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CategoriesSection() {
  const { customer } = useAuth()

  const categories = [
    {
      id: 1,
      title: "Aniversários",
      description: "Bolos personalizados para tornar seu aniversário ainda mais especial",
      icon: "🎉",
      image: "/beautiful-birthday-cake-with-colorful-decorations.jpg",
    },
    {
      id: 2,
      title: "Casamentos",
      description: "Bolos elegantes e sofisticados para o dia mais importante da sua vida",
      icon: "💒",
      image: "/elegant-white-wedding-cake-with-flowers.jpg",
    },
    {
      id: 3,
      title: "Eventos",
      description: "Bolos temáticos para formaturas, batizados e celebrações especiais",
      icon: "🎊",
      image: "/themed-celebration-cake-for-special-events.jpg",
    },
  ]

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Nossas Especialidades</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cada bolo é uma obra de arte criada especialmente para sua ocasião
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-card rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute top-4 left-4 text-4xl bg-white/90 rounded-full w-16 h-16 flex items-center justify-center">
                  {category.icon}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-3">{category.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{category.description}</p>
                <Link href={customer ? "/produtos" : "/cadastro"}>
                  <Button className="w-full">{customer ? "Ver Produtos" : "Fazer Pedido"}</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
