interface Props {
  onGetStarted: () => void
}

export default function HeroSection({ onGetStarted }: Props) {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-24 text-center md:py-32">
      <h1 className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl">
        EscreveAI
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-zinc-400 md:text-xl">
        Gere textos profissionais com inteligência artificial.
        Escolha o tipo, preencha o contexto e receba o texto pronto para copiar.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          onClick={onGetStarted}
          className="rounded-full bg-violet-600 px-8 py-3 font-medium text-white transition-colors hover:bg-violet-500"
        >
          Começar a escrever
        </button>
      </div>
    </section>
  )
}
