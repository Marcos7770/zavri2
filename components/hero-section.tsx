export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-card via-muted to-background h-[400px] flex flex-col items-center justify-center text-foreground text-center p-8 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-secondary/10 rounded-full blur-lg"></div>

      <div className="text-6xl mb-4">🍰</div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide text-primary">Bolos Únicos</h1>
      <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mb-4"></div>
      <p className="text-lg font-light opacity-80 max-w-md text-muted-foreground">
        Criamos momentos especiais com sabores inesquecíveis para suas celebrações
      </p>
    </section>
  )
}
