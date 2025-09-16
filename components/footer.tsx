export function Footer() {
  return (
    <footer className="bg-gradient-to-t from-[#e6e6eb] to-[#f5f5f7] text-[#4b4b5e] text-center py-12 mt-16 border-t border-[#d9d9e0]">
      <div className="max-w-4xl mx-auto px-8">
        <div className="mb-8">
          <h3 className="text-xl font-light mb-4">ZAVRI</h3>
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#4b4b5e] to-transparent mx-auto mb-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8 text-sm">
          <div>
            <h4 className="font-medium mb-3">Contato</h4>
            <p className="font-light">(11) 96234-378</p>
            <p className="font-light">(11) 95083-6604</p>
          </div>

          <div>
            <h4 className="font-medium mb-3">Redes Sociais</h4>
            <a
              href="https://instagram.com/zavri.co"
              target="_blank"
              className="text-[#4b4b5e] hover:text-[#2f2f3a] transition-colors font-light"
              rel="noreferrer"
            >
              @zavri.co
            </a>
          </div>

          <div>
            <h4 className="font-medium mb-3">Atendimento</h4>
            <p className="font-light">Segunda à Sexta</p>
            <p className="font-light">9h às 18h</p>
          </div>
        </div>

        <div className="border-t border-[#d9d9e0] pt-6">
          <p className="text-xs font-light opacity-70">&copy; 2025 ZAVRI - Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  )
}
