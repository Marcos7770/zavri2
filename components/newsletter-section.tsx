import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSection() {
  return (
    <section className="bg-muted py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Fique por Dentro das Novidades</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Receba em primeira mão nossos lançamentos, promoções exclusivas e dicas de estilo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input type="email" placeholder="Seu melhor e-mail" className="flex-1" />
            <Button className="px-8">Inscrever-se</Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Ao se inscrever, você concorda com nossa política de privacidade.
          </p>
        </div>
      </div>
    </section>
  )
}
