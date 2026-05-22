import { useReveal } from '../hooks/useReveal'

const EXPERIENCES = [
  {
    id: 1,
    role: 'Analista de Desenvolvimento',
    company: 'Serasa Experian',
    period: '2023 — 2026',
    current: false,
    color: '#ef4444',
    description:
      'Desenvolvimento e manutenção de sistemas e APIs em ambiente de alta disponibilidade, atuação com tecnologias modernas para back-end e integração de serviços. Participação em projetos escaláveis, aplicação de boas práticas e colaboração em equipe ágil com entregas contínuas.',
    highlights: ['Java', 'Spring Boot', 'APIs RESTful', 'Microsserviços', 'Metodologia Ágil', 'CI/CD'],
  },
  {
    id: 2,
    role: 'Gerente',
    company: 'Farmácia Soulfarma',
    period: '2019 — 2023',
    current: false,
    color: '#94a3b8',
    description:
      'Gestão de equipe, controle de estoque, atendimento ao cliente e organização operacional. Acompanhamento de metas, resultados e controle financeiro básico. Experiência que desenvolveu liderança, responsabilidade, visão de negócio e capacidade de tomada de decisão sob pressão.',
    highlights: ['Liderança', 'Gestão de Equipe', 'Controle de Estoque', 'Metas e Resultados'],
  },
  {
    id: 3,
    role: 'Auxiliar Administrativo',
    company: 'Toyota',
    period: '2018 — 2019',
    current: false,
    color: '#94a3b8',
    description:
      'Apoio em rotinas administrativas, gestão de documentos, arquivos, planilhas e processos internos. Experiência que desenvolveu organização, atenção a processos e trabalho em ambiente corporativo estruturado.',
    highlights: ['Processos Administrativos', 'Organização', 'Planilhas', 'Documentação'],
  },
]

export default function Experience() {
  const ref = useReveal()

  return (
    <section id="experiencia" className="relative py-28 overflow-hidden" ref={ref}>
<div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 30% 60%, rgba(153,27,27,0.08) 0%, transparent 60%)' }}
      />

      <div className="max-w-5xl mx-auto px-6">
<div className="flex flex-col gap-3 mb-16 reveal">
          <span className="text-red-500 text-sm font-semibold tracking-widest uppercase font-mono">
            // trajetória
          </span>
          <h2 className="section-title">
            Experiência{' '}
            <span className="text-gradient-red">Profissional</span>
          </h2>
        </div>
<div className="relative">
<div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{
              background: 'linear-gradient(to bottom, transparent, rgba(220,38,38,0.4) 10%, rgba(220,38,38,0.6) 50%, rgba(220,38,38,0.4) 90%, transparent)',
              transform: 'translateX(-50%)',
            }}
          />

          <div className="flex flex-col gap-12">
            {EXPERIENCES.map((exp, i) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } reveal reveal-delay-${Math.min(i + 1, 3)}`}
              >
<div
                  className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-2 flex-shrink-0 z-10"
                  style={{
                    background: exp.current ? '#dc2626' : '#1e1e1e',
                    borderColor: exp.current ? '#ef4444' : '#374151',
                    transform: 'translate(-50%, 4px)',
                    boxShadow: exp.current ? '0 0 16px rgba(220,38,38,0.6)' : 'none',
                  }}
                />
<div className="hidden md:block md:w-1/2" />
<div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'}`}>
                  <div
                    className="glass-card p-6 flex flex-col gap-4"
                    style={{
                      borderColor: exp.current ? 'rgba(220,38,38,0.25)' : 'rgba(255,255,255,0.06)',
                    }}
                  >
<div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-white text-lg">{exp.role}</h3>
                        <div className="text-red-400 font-semibold text-sm mt-0.5">{exp.company}</div>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <span className="text-slate-500 text-xs font-mono">{exp.period}</span>
                        {exp.current && (
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              background: 'rgba(220,38,38,0.15)',
                              color: '#f87171',
                              border: '1px solid rgba(220,38,38,0.3)',
                            }}
                          >
                            Atual
                          </span>
                        )}
                      </div>
                    </div>
<p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>
<div className="flex flex-wrap gap-2">
                      {exp.highlights.map((h) => (
                        <span key={h} className="tag text-xs">{h}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
