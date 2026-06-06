interface Props {
  onGetStarted: () => void
}

export default function HeroSection({ onGetStarted }: Props) {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden px-4 py-28 text-center md:py-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-3xl" />

      <div className="animate-fade-in relative">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-4 py-1.5 text-xs text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          IA generativa para seus textos
        </div>

        <h1 className="bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl">
          EscreveAI
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-400 md:text-xl">
          Gere textos profissionais com inteligência artificial.
          Escolha o tipo, preencha o contexto e receba o texto pronto para copiar.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            onClick={onGetStarted}
            className="group relative overflow-hidden rounded-full bg-violet-600 px-8 py-3 font-medium text-white transition-all duration-300 hover:bg-violet-500"
          >
            <span className="relative z-10">Começar a escrever</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-violet-400/0 via-white/10 to-violet-400/0 transition-transform duration-500 group-hover:translate-x-full" />
          </button>
        </div>
      </div>
    </section>
  )
}
