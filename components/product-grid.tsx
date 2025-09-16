"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { type Product, getProducts } from "@/lib/products"

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    setProducts(getProducts())
  }, [])

  const openWhatsApp = (productName: string, price: number) => {
    const phoneNumber = "5511965234378" // WhatsApp format with country code
    const message = `Olá! Tenho interesse no produto: ${productName} - R$ ${price.toFixed(2).replace(".", ",")}`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="py-12 px-8 bg-gradient-to-b from-white to-[#f9f9f9]">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-light text-[#4b4b5e] mb-2">Nossa Coleção</h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#c7c7d1] to-transparent mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="relative overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={400}
                height={400}
                className="w-full h-[350px] object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="p-6">
              <h3 className="text-xl text-[#4b4b5e] font-light mb-2 text-center">{product.name}</h3>
              <p className="text-2xl font-medium text-[#4b4b5e] mb-6 text-center">
                R$ {product.price.toFixed(2).replace(".", ",")}
              </p>

              <button onClick={() => openWhatsApp(product.name, product.price)} className="whatsapp-button">
                Entrar em contato com vendedor
              </button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .whatsapp-button {
          width: 100% !important;
          background: #128C7E !important;
          color: #ffffff !important;
          border: none !important;
          padding: 12px 24px !important;
          border-radius: 25px !important;
          font-size: 16px !important;
          font-weight: 500 !important;
          cursor: pointer !important;
          transition: all 0.3s ease !important;
          box-shadow: 0 4px 12px rgba(18, 140, 126, 0.3) !important;
          text-decoration: none !important;
          display: block !important;
          text-align: center !important;
        }
        
        .whatsapp-button:hover {
          background: #0e6b5c !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 20px rgba(18, 140, 126, 0.4) !important;
        }
      `}</style>
    </section>
  )
}
