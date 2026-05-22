import { useReveal } from '../hooks/useReveal'

const HIGHLIGHTS = [
  { label: 'APIs RESTful', icon: '⚡' },
  { label: 'Microsserviços', icon: '🔗' },
  { label: 'Swagger / OpenAPI', icon: '📖' },
  { label: 'Clean Code', icon: '✨' },
  { label: 'Deploy', icon: '🚀' },
  { label: 'Banco de Dados', icon: '🗄️' },
]

const STATS = [
  { value: '3+', label: 'Anos de experiência' },
  { value: '10+', label: 'Tecnologias dominadas' },
  { value: '6+', label: 'Certificações' },
]

export default function About() {
  const ref = useReveal()

  return (
    <section id="sobre" className="relative py-28 overflow-hidden" ref={ref}>
      <div
        className="absolute top-1/2 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(153,27,27,0.12) 0%, transparent 70%)',
          transform: 'translate(30%, -50%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-3 mb-16 reveal">
          <span className="text-red-500 text-sm font-semibold tracking-widest uppercase font-mono">
            // sobre mim
          </span>
          <h2 className="section-title">
            Quem sou <span className="text-gradient-red">eu</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">    
          <div className="flex flex-col gap-8">
            <p className="text-lg text-slate-300 leading-relaxed reveal reveal-delay-1">
              Sou um profissional de Tecnologia da Informação com foco em{' '}
              <span className="text-white font-medium">Desenvolvimento de Sistemas</span>.
              Tenho experiência prática com desenvolvimento de APIs, organização de projetos,
              arquitetura de microsserviços e integração entre sistemas.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed reveal reveal-delay-2">
              Busco construir soluções{' '}
              <span className="text-red-400 font-medium">eficientes, escaláveis e bem estruturadas</span>,
              mantendo atenção à qualidade do código, documentação e boas práticas de desenvolvimento.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed reveal reveal-delay-3">
              Atualmente, atuo como <span className="text-white font-medium">Analista de Desenvolvimento
              na Serasa Experian</span>, onde colaboro em projetos de alta disponibilidade, com foco em
              back-end, integrações e equipes ágeis.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 reveal reveal-delay-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-gradient-red">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-1 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item, i) => (
              <div
                key={item.label}
                className={`glass-card p-5 flex items-center gap-4 reveal reveal-delay-${Math.min(i + 1, 5)}`}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: 'rgba(220,38,38,0.12)', border: '1px solid rgba(220,38,38,0.2)' }}
                >
                  {item.icon}
                </div>
                <span className="text-sm font-semibold text-slate-200">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-16 glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 reveal"
          style={{ borderColor: 'rgba(220,38,38,0.2)' }}
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.2), rgba(127,29,29,0.3))', border: '1px solid rgba(220,38,38,0.3)' }}
          >
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <div>
            <div className="text-white font-semibold">Análise e Desenvolvimento de Sistemas</div>
            <div className="text-slate-400 text-sm mt-0.5">
              Universidade de Fortaleza — UNIFOR &nbsp;·&nbsp; Em andamento
            </div>
          </div>
          <div className="sm:ml-auto">
            <span className="tag">Em andamento</span>
          </div>
        </div>
      </div>
    </section>
  )
}
