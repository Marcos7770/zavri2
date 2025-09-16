// Default products data
const defaultProducts = [
  {
    id: 1,
    name: "Body Vermelho Elegante",
    price: 89.9,
    image: "public/images/body-vermelho.jpg",
  },
  {
    id: 2,
    name: "Body Marrom Sofisticado",
    price: 94.9,
    image: "public/images/body-marrom.jpg",
  },
  {
    id: 3,
    name: "Cropped Preto Clássico",
    price: 79.9,
    image: "public/images/cropped-preto.png",
  },
]

// Products management
function getProducts() {
  const stored = localStorage.getItem("zavri_products")
  return stored ? JSON.parse(stored) : defaultProducts
}

function saveProducts(products) {
  localStorage.setItem("zavri_products", JSON.stringify(products))
}

function addProduct(product) {
  const products = getProducts()
  const newId = Math.max(...products.map((p) => p.id), 0) + 1
  product.id = newId
  products.push(product)
  saveProducts(products)
  renderProducts()
}

function deleteProduct(id) {
  const products = getProducts().filter((p) => p.id !== id)
  saveProducts(products)
  renderProducts()
}

function updateProduct(id, updatedProduct) {
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updatedProduct }
    saveProducts(products)
    renderProducts()
  }
}

// WhatsApp integration
function openWhatsApp(productName, price) {
  const phoneNumber = "5511965234378"
  const message = `Olá! Tenho interesse no produto: ${productName} - R$ ${price.toFixed(2).replace(".", ",")}`
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, "_blank")
}

// Render products
function renderProducts() {
  const products = getProducts()
  const grid = document.getElementById("products-grid")

  grid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl">
            <div class="relative overflow-hidden">
                <img src="${product.image}" alt="${product.name}" 
                     class="product-image w-full h-80 object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div class="p-6">
                <h3 class="text-xl text-gray-700 font-light mb-2 text-center">${product.name}</h3>
                <p class="text-2xl font-medium text-gray-700 mb-6 text-center">
                    R$ ${product.price.toFixed(2).replace(".", ",")}
                </p>
                <button onclick="openWhatsApp('${product.name}', ${product.price})" 
                        class="whatsapp-button">
                    Entrar em contato com vendedor
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

// Admin functionality
let adminMode = false

function toggleAdmin() {
  adminMode = !adminMode
  if (adminMode) {
    showAdminPanel()
  } else {
    hideAdminPanel()
  }
}

function showAdminPanel() {
  const adminPanel = document.createElement("div")
  adminPanel.id = "admin-panel"
  adminPanel.className = "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  adminPanel.innerHTML = `
        <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-2xl font-bold">Administração de Produtos</h2>
                <button onclick="toggleAdmin()" class="text-gray-500 hover:text-gray-700">✕</button>
            </div>
            
            <div class="mb-6">
                <h3 class="text-lg font-semibold mb-2">Adicionar Produto</h3>
                <form onsubmit="handleAddProduct(event)" class="space-y-3">
                    <input type="text" id="product-name" placeholder="Nome do produto" required 
                           class="w-full p-2 border rounded">
                    <input type="number" id="product-price" placeholder="Preço" step="0.01" required 
                           class="w-full p-2 border rounded">
                    <input type="url" id="product-image" placeholder="URL da imagem" required 
                           class="w-full p-2 border rounded">
                    <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                        Adicionar Produto
                    </button>
                </form>
            </div>
            
            <div>
                <h3 class="text-lg font-semibold mb-2">Produtos Existentes</h3>
                <div id="admin-products-list"></div>
            </div>
        </div>
    `

  document.body.appendChild(adminPanel)
  renderAdminProducts()
}

function hideAdminPanel() {
  const panel = document.getElementById("admin-panel")
  if (panel) {
    panel.remove()
  }
}

function renderAdminProducts() {
  const products = getProducts()
  const list = document.getElementById("admin-products-list")

  list.innerHTML = products
    .map(
      (product) => `
        <div class="flex justify-between items-center p-2 border-b">
            <div>
                <strong>${product.name}</strong> - R$ ${product.price.toFixed(2).replace(".", ",")}
            </div>
            <button onclick="deleteProduct(${product.id})" 
                    class="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
                Excluir
            </button>
        </div>
    `,
    )
    .join("")
}

function handleAddProduct(event) {
  event.preventDefault()

  const name = document.getElementById("product-name").value
  const price = Number.parseFloat(document.getElementById("product-price").value)
  const image = document.getElementById("product-image").value

  addProduct({ name, price, image })

  // Clear form
  event.target.reset()
  renderAdminProducts()
}

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  renderProducts()
})
