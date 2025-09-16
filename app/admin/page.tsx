"use client"

import { useState, useEffect } from "react"
import { type Product, getProducts, addProduct, updateProduct, deleteProduct } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Trash2, Edit, Plus, Save, X } from "lucide-react"
import Image from "next/image"

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
  })

  useEffect(() => {
    setProducts(getProducts())
  }, [])

  const handleSave = () => {
    if (!formData.name || !formData.price) return

    const productData = {
      name: formData.name,
      price: Number.parseFloat(formData.price),
      image: formData.image || "/placeholder.svg",
      description: formData.description,
    }

    if (editingId) {
      updateProduct(editingId, productData)
    } else {
      addProduct(productData)
    }

    setProducts(getProducts())
    resetForm()
  }

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      image: product.image,
      description: product.description || "",
    })
    setEditingId(product.id)
    setShowAddForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
      deleteProduct(id)
      setProducts(getProducts())
    }
  }

  const resetForm = () => {
    setFormData({ name: "", price: "", image: "", description: "" })
    setEditingId(null)
    setShowAddForm(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f9fa] to-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-light text-[#4b4b5e] mb-2">Administração ZAVRI</h1>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-[#c7c7d1] to-transparent mx-auto"></div>
        </div>

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-light text-[#4b4b5e]">Gerenciar Produtos</h2>
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-[#4b4b5e] to-[#6b6b7e] hover:from-[#3b3b4e] hover:to-[#5b5b6e] text-white rounded-full px-6"
          >
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Produto
          </Button>
        </div>

        {showAddForm && (
          <Card className="mb-8 border-0 shadow-lg rounded-2xl">
            <CardHeader className="bg-gradient-to-r from-[#f8f9fa] to-white rounded-t-2xl">
              <CardTitle className="text-[#4b4b5e] font-light">
                {editingId ? "Editar Produto" : "Novo Produto"}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-[#4b4b5e]">
                    Nome do Produto
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-xl border-[#e1e1e8] focus:border-[#4b4b5e]"
                  />
                </div>
                <div>
                  <Label htmlFor="price" className="text-[#4b4b5e]">
                    Preço (R$)
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="rounded-xl border-[#e1e1e8] focus:border-[#4b4b5e]"
                  />
                </div>
                <div>
                  <Label htmlFor="image" className="text-[#4b4b5e]">
                    URL da Imagem
                  </Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="/images/produto.jpg"
                    className="rounded-xl border-[#e1e1e8] focus:border-[#4b4b5e]"
                  />
                </div>
                <div>
                  <Label htmlFor="description" className="text-[#4b4b5e]">
                    Descrição
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="rounded-xl border-[#e1e1e8] focus:border-[#4b4b5e]"
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <Button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1ea952] hover:to-[#0e6b5c] text-white rounded-full px-6"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Salvar
                </Button>
                <Button
                  onClick={resetForm}
                  variant="outline"
                  className="border-[#e1e1e8] text-[#4b4b5e] rounded-full px-6 bg-transparent"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancelar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <div className="relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleEdit(product)}
                    className="bg-white/90 text-[#4b4b5e] hover:bg-white rounded-full p-2"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-500/90 text-white hover:bg-red-600 rounded-full p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-medium text-[#4b4b5e] mb-1">{product.name}</h3>
                <p className="text-lg font-semibold text-[#4b4b5e] mb-2">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </p>
                {product.description && <p className="text-sm text-gray-600">{product.description}</p>}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            onClick={() => (window.location.href = "/")}
            variant="outline"
            className="border-[#4b4b5e] text-[#4b4b5e] hover:bg-[#4b4b5e] hover:text-white rounded-full px-8"
          >
            Voltar para a Loja
          </Button>
        </div>
      </div>
    </div>
  )
}
