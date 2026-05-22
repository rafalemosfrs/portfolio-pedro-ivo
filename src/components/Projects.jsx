import { useReveal } from '../hooks/useReveal'

const PROJECTS = [
  {
    id: 1,
    title: 'Muda aqui',
    description:
      'Muda aqui a descrição',
    tags: ['React', 'Node.js', 'JavaScript', 'REST API', 'JWT'], // altera aqui as stacks do projeto
    icon: '⚛️',
    accent: '#ef4444',
    available: false,
  },
  {
    id: 2,
    title: 'Muda aqui',
    description:
      'Muda aqui a descrição',
    tags: ['React', 'Node.js', 'JavaScript', 'REST API', 'JWT'], // altera aqui as stacks do projeto
    icon: '⚛️',
    accent: '#ef4444',
    available: false,
  },
]

export default function Projects() {
  const ref = useReveal()

  return (
    <section id="projetos" className="relative py-28 overflow-hidden" ref={ref}>
<div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(153,27,27,0.08) 0%, transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
<div className="flex flex-col gap-3 mb-16 reveal">
          <span className="text-red-500 text-sm font-semibold tracking-widest uppercase font-mono">
            // projetos
          </span>
          <h2 className="section-title">
            Trabalhos em{' '}
            <span className="text-gradient-red">destaque</span>
          </h2>
          <p className="section-subtitle">
            Projetos que demonstram minha capacidade técnica em construir soluções estruturadas e orientadas a boas práticas.
          </p>
        </div>
<div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              className={`glass-card p-7 flex flex-col gap-5 reveal reveal-delay-${Math.min(i + 1, 4)}`}
              style={{ '--accent': project.accent }}
            >
<div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{
                      background: `${project.accent}18`,
                      border: `1px solid ${project.accent}30`,
                    }}
                  >
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white leading-snug">{project.title}</h3>
                  </div>
                </div>
<span
                  className="text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0"
                  style={{
                    background: 'rgba(245,158,11,0.1)',
                    color: '#f59e0b',
                    border: '1px solid rgba(245,158,11,0.2)',
                  }}
                >
                  Em breve
                </span>
              </div>
<p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
<div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag text-xs">{tag}</span>
                ))}
              </div>
<div className="flex gap-3 pt-1">
                <button
                  disabled
                  className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg opacity-40 cursor-not-allowed"
                  style={{
                    background: `${project.accent}18`,
                    border: `1px solid ${project.accent}25`,
                    color: project.accent,
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Ver projeto
                </button>
                <button
                  disabled
                  className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg opacity-40 cursor-not-allowed"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#94a3b8',
                  }}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  Ver código
                </button>
              </div>
            </div>
          ))}
        </div>
<div className="mt-12 text-center reveal">
          <p className="text-slate-500 text-sm mb-4">
            Mais projetos em desenvolvimento. Acompanhe no GitHub.
          </p>
          <a
            href="https://github.com/pedroivoz"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            Ver perfil no GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
