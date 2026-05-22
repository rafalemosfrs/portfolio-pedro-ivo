import { useReveal } from '../hooks/useReveal'

const CARDS = [
  {
    icon: (
      <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    title: 'Pensamento estruturado',
    description:
      'Abordo cada problema com clareza, dividindo a solução em camadas bem definidas, priorizando a manutenibilidade e a legibilidade do código.',
  },
  {
    icon: (
      <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Visão de produto',
    description:
      'Além do código, entendo o impacto do software no negócio. Minha experiência em gestão contribui para uma visão mais ampla das entregas técnicas.',
  },
  {
    icon: (
      <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    title: 'Base sólida em back-end',
    description:
      'Com Java como tecnologia principal e experiência em Spring Boot, microsserviços e APIs, desenvolvo sistemas preparados para crescer com segurança e robustez.',
  },
]

export default function Differentials() {
  const ref = useReveal()

  return (
    <section className="relative py-28 overflow-hidden" ref={ref}>
<div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(153,27,27,0.12) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
<div className="text-center max-w-3xl mx-auto mb-20 reveal">
          <span className="text-red-500 text-sm font-semibold tracking-widest uppercase font-mono block mb-4">
            // diferencial
          </span>
          <h2 className="section-title mb-6">
            Código limpo, arquitetura organizada e{' '}
            <span className="text-gradient-red">foco em entrega real</span>.
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Meu foco é desenvolver soluções que não apenas funcionem, mas que sejam fáceis de manter,
            documentadas, escaláveis e preparadas para crescer.
          </p>
        </div>
<div className="grid md:grid-cols-3 gap-6">
          {CARDS.map((card, i) => (
            <div
              key={card.title}
              className={`glass-card p-8 flex flex-col gap-5 text-center items-center reveal reveal-delay-${i + 1}`}
            >
<div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'rgba(220,38,38,0.08)',
                  border: '1px solid rgba(220,38,38,0.2)',
                  boxShadow: '0 0 30px rgba(220,38,38,0.08)',
                }}
              >
                {card.icon}
              </div>
              <h3 className="font-bold text-white text-lg">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
<div
          className="mt-24 h-px reveal"
          style={{ background: 'linear-gradient(to right, transparent, rgba(220,38,38,0.3), transparent)' }}
        />
      </div>
    </section>
  )
}
