// Sistema de administração ZAVRI
class AdminSystem {
  constructor() {
    this.products = this.loadProducts()
    this.init()
  }

  init() {
    this.renderProducts()
    this.setupEventListeners()
  }

  setupEventListeners() {
    const form = document.getElementById("productForm")
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      this.addProduct()
    })
  }

  loadProducts() {
    const saved = localStorage.getItem("zavri_products")
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: "produto-1",
            name: "Body Cropped Preto",
            price: "R$ 89,90",
            image: "public/images/cropped-preto.png",
          },
          {
            id: "produto-2",
            name: "Body Vermelho Elegante",
            price: "R$ 95,90",
            image: "public/images/body-vermelho.jpg",
          },
          {
            id: "produto-3",
            name: "Body Marrom Sofisticado",
            price: "R$ 92,90",
            image: "public/images/body-marrom.jpg",
          },
        ]
  }

  saveProducts() {
    localStorage.setItem("zavri_products", JSON.stringify(this.products))
  }

  addProduct() {
    const name = document.getElementById("productName").value
    const price = document.getElementById("productPrice").value
    const image = document.getElementById("productImage").value

    const newProduct = {
      id: "produto-" + Date.now(),
      name: name,
      price: price,
      image: image,
    }

    this.products.push(newProduct)
    this.saveProducts()
    this.renderProducts()

    // Limpar formulário
    document.getElementById("productForm").reset()

    alert("Produto adicionado com sucesso!")
  }

  editProduct(id) {
    const product = this.products.find((p) => p.id === id)
    if (!product) return

    const newName = prompt("Nome do produto:", product.name)
    if (newName === null) return

    const newPrice = prompt("Preço:", product.price)
    if (newPrice === null) return

    const newImage = prompt("URL da imagem:", product.image)
    if (newImage === null) return

    product.name = newName
    product.price = newPrice
    product.image = newImage

    this.saveProducts()
    this.renderProducts()
    alert("Produto atualizado com sucesso!")
  }

  deleteProduct(id) {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
      this.products = this.products.filter((p) => p.id !== id)
      this.saveProducts()
      this.renderProducts()
      alert("Produto excluído com sucesso!")
    }
  }

  renderProducts() {
    const container = document.getElementById("productsList")

    if (this.products.length === 0) {
      container.innerHTML = '<p class="text-gray-500 text-center col-span-full">Nenhum produto cadastrado</p>'
      return
    }

    container.innerHTML = this.products
      .map(
        (product) => `
            <div class="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover rounded-lg mb-3" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjOTk5Ij5JbWFnZW0</text></svg>'">
                <h3 class="font-bold text-gray-800 mb-1">${product.name}</h3>
                <p class="text-pink-600 font-bold text-lg mb-3">${product.price}</p>
                <div class="flex gap-2">
                    <button onclick="adminSystem.editProduct('${product.id}')" class="flex-1 bg-blue-500 text-white py-2 px-3 rounded-lg text-sm hover:bg-blue-600 transition-colors">
                        Editar
                    </button>
                    <button onclick="adminSystem.deleteProduct('${product.id}')" class="flex-1 bg-red-500 text-white py-2 px-3 rounded-lg text-sm hover:bg-red-600 transition-colors">
                        Excluir
                    </button>
                </div>
            </div>
        `,
      )
      .join("")
  }
}

// Inicializar sistema
const adminSystem = new AdminSystem()
