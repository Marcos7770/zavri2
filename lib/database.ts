export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  createdAt: string
}

export interface CakeProduct {
  id: string
  name: string
  category: "aniversario" | "casamento" | "evento"
  price: number
  image: string
  description: string
}

export interface CartItem {
  product: CakeProduct
  quantity: number
  customization?: string
}

export interface Order {
  id: string
  customerId: string
  items: CartItem[]
  total: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered"
  paymentMethod: "pix" | "card" | "cash"
  deliveryDate: string
  notes?: string
  createdAt: string
}

class Database {
  private customers: Customer[] = []
  private products: CakeProduct[] = []
  private orders: Order[] = []

  constructor() {
    this.loadFromStorage()
    this.initializeProducts()
  }

  private loadFromStorage() {
    const customers = localStorage.getItem("cake_customers")
    const orders = localStorage.getItem("cake_orders")

    if (customers) this.customers = JSON.parse(customers)
    if (orders) this.orders = JSON.parse(orders)
  }

  private saveToStorage() {
    localStorage.setItem("cake_customers", JSON.stringify(this.customers))
    localStorage.setItem("cake_orders", JSON.stringify(this.orders))
  }

  private initializeProducts() {
    this.products = [
      {
        id: "1",
        name: "Bolo de Aniversário Personalizado",
        category: "aniversario",
        price: 89.9,
        image: "/beautiful-birthday-cake-with-colorful-decorations.jpg",
        description: "Bolo decorado especialmente para aniversários com tema personalizado",
      },
      {
        id: "2",
        name: "Bolo de Casamento Elegante",
        category: "casamento",
        price: 299.9,
        image: "/elegant-white-wedding-cake-with-flowers.jpg",
        description: "Bolo de casamento com múltiplas camadas e decoração floral",
      },
      {
        id: "3",
        name: "Bolo para Eventos Especiais",
        category: "evento",
        price: 149.9,
        image: "/themed-celebration-cake-for-special-events.jpg",
        description: "Bolo temático para eventos corporativos e celebrações especiais",
      },
    ]
  }

  // Customer methods
  createCustomer(customerData: Omit<Customer, "id" | "createdAt">): Customer {
    const customer: Customer = {
      ...customerData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    this.customers.push(customer)
    this.saveToStorage()
    return customer
  }

  getCustomerByEmail(email: string): Customer | undefined {
    return this.customers.find((c) => c.email === email)
  }

  // Product methods
  getProducts(): CakeProduct[] {
    return this.products
  }

  getProductById(id: string): CakeProduct | undefined {
    return this.products.find((p) => p.id === id)
  }

  getProductsByCategory(category: string): CakeProduct[] {
    return this.products.filter((p) => p.category === category)
  }

  // Order methods
  createOrder(orderData: Omit<Order, "id" | "createdAt">): Order {
    const order: Order = {
      ...orderData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    this.orders.push(order)
    this.saveToStorage()
    return order
  }

  getOrdersByCustomer(customerId: string): Order[] {
    return this.orders.filter((o) => o.customerId === customerId)
  }

  getAllOrders(): Order[] {
    return this.orders
  }

  updateOrderStatus(orderId: string, status: Order["status"]): boolean {
    const order = this.orders.find((o) => o.id === orderId)
    if (order) {
      order.status = status
      this.saveToStorage()
      return true
    }
    return false
  }
}

export const db = new Database()
