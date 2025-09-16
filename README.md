# 🍰 Doce Arte - Confeitaria Online

Sistema completo de e-commerce para confeitaria com gestão de clientes, produtos e pedidos.

## 🚀 Funcionalidades

- ✅ Catálogo de bolos por categoria
- ✅ Sistema de cadastro e login
- ✅ Carrinho de compras
- ✅ Checkout com múltiplas formas de pagamento
- ✅ Acompanhamento de pedidos
- ✅ Design responsivo e elegante

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn

## 🛠️ Instalação

\`\`\`bash
# Clone o repositório
git clone [url-do-repositorio]

# Entre na pasta
cd doce-arte-confeitaria

# Instale as dependências
npm install

# Execute o projeto
npm run dev
\`\`\`

## 📁 Estrutura do Projeto

\`\`\`
doce-arte-confeitaria/
├── app/                    # Páginas (Next.js App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   ├── globals.css        # Estilos globais
│   ├── cadastro/          # Página de cadastro
│   ├── login/             # Página de login
│   ├── produtos/          # Catálogo de produtos
│   ├── carrinho/          # Carrinho de compras
│   ├── checkout/          # Página de pagamento
│   ├── pedido-confirmado/ # Confirmação do pedido
│   └── meus-pedidos/      # Histórico de pedidos
├── components/            # Componentes reutilizáveis
│   ├── header.tsx         # Cabeçalho
│   ├── hero-section.tsx   # Seção hero
│   ├── categories-section.tsx # Categorias
│   ├── contact-section.tsx    # Contato
│   ├── footer.tsx         # Rodapé
│   └── ui/               # Componentes UI (shadcn)
├── contexts/             # Contextos React
│   ├── auth-context.tsx  # Autenticação
│   └── cart-context.tsx  # Carrinho
├── lib/                  # Utilitários
│   ├── database.ts       # Sistema de BD local
│   └── utils.ts          # Funções utilitárias
└── public/images/        # Imagens dos produtos
\`\`\`

## 🎨 Design System

### Paleta de Cores
- **Primary**: #d97706 (Amber 600)
- **Secondary**: #f97316 (Orange 500)
- **Background**: #ffffff
- **Card**: #fefce8

### Tipografia
- **Sans**: Geist Sans
- **Mono**: Geist Mono

## 💾 Banco de Dados

O sistema utiliza localStorage para persistência de dados:

### Entidades
- **Customer**: Dados dos clientes
- **CakeProduct**: Produtos disponíveis
- **Order**: Pedidos realizados
- **CartItem**: Itens do carrinho

### Métodos Principais
\`\`\`typescript
// Clientes
db.createCustomer(data)
db.getCustomerByEmail(email)

// Produtos
db.getProducts()
db.getProductsByCategory(category)

// Pedidos
db.createOrder(data)
db.getOrdersByCustomer(customerId)
db.updateOrderStatus(orderId, status)
\`\`\`

## 🛒 Fluxo de Compra

1. **Navegação**: Cliente navega pelas categorias
2. **Seleção**: Adiciona produtos ao carrinho
3. **Cadastro/Login**: Autentica-se no sistema
4. **Checkout**: Escolhe forma de pagamento
5. **Confirmação**: Recebe confirmação do pedido
6. **Acompanhamento**: Monitora status do pedido

## 📱 Responsividade

- Design mobile-first
- Breakpoints otimizados
- Interface adaptável

## 🔧 Tecnologias

- **Next.js 14**: Framework React
- **TypeScript**: Tipagem estática
- **Tailwind CSS**: Estilização
- **React Context**: Estado global
- **localStorage**: Persistência

## 📞 Contato

Sistema integrado com WhatsApp para atendimento direto ao cliente.

## 📄 Licença

Este projeto está sob a licença MIT.
\`\`\`

```json file="" isHidden
