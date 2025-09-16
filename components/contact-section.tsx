"use client"

export function ContactSection() {
  const handleWhatsAppContact = () => {
    const phoneNumber = "5511965234378" // Número do vendedor
    const message = "Olá! Gostaria de saber mais sobre os bolos artesanais da Doce Arte."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="text-5xl mb-4">📱</div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Pronto para Encomendar?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Entre em contato conosco pelo WhatsApp e vamos criar juntos o bolo perfeito para sua ocasião especial
          </p>
        </div>

        <button
          onClick={handleWhatsAppContact}
          className="inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          style={{
            backgroundColor: "#25D366",
            color: "black",
            border: "none",
          }}
        >
          <span className="text-2xl" style={{ color: "black" }}>
            💬
          </span>
          Falar com Vendedor
        </button>

        <div className="mt-8 text-sm text-muted-foreground">
          <p>Respondemos rapidamente e estamos prontos para ajudar!</p>
        </div>
      </div>
    </section>
  )
}
