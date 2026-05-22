import { useReveal } from '../hooks/useReveal'

const CERTS = [
  {
    title: 'Java Completo: POO + Projetos',
    institution: 'Udemy',
    hours: null,
    icon: '☕',
    accent: '#ef4444',
  },
  {
    title: 'Java',
    institution: 'Curso em Vídeo',
    hours: null,
    icon: '☕',
    accent: '#ef4444',
  },
  {
    title: 'Curso Completo de Bancos de Dados Relacionais',
    institution: 'Udemy',
    hours: 41,
    icon: '🗄️',
    accent: '#ef4444',
  },
  {
    title: 'Git Completo: Do Básico ao Avançado',
    institution: 'Udemy',
    hours: 7,
    icon: '🔀',
    accent: '#ef4444',
  },
  {
    title: 'Arquitetura de Redes',
    institution: 'Udemy',
    hours: 25,
    icon: '🌐',
    accent: '#ef4444',
  },
  {
    title: 'Inglês Básico I — Módulo I',
    institution: 'Speak Easy',
    hours: 56,
    icon: '🌍',
    accent: '#ef4444',
  },
]

export default function Certificates() {
  const ref = useReveal()

  return (
    <section id="certificados" className="relative py-28 overflow-hidden" ref={ref}>
<div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 70% 40%, rgba(153,27,27,0.07) 0%, transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
<div className="flex flex-col gap-3 mb-16 reveal">
          <span className="text-red-500 text-sm font-semibold tracking-widest uppercase font-mono">
            // formação complementar
          </span>
          <h2 className="section-title">
            <span className="text-gradient-red">Certificações</span>{' '}
            & Cursos
          </h2>
          <p className="section-subtitle">
            Aprendizado contínuo como base para evolução técnica e profissional.
          </p>
        </div>
<div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {CERTS.map((cert, i) => (
            <div
              key={cert.title}
              className={`glass-card p-6 flex flex-col gap-4 reveal reveal-delay-${Math.min(i + 1, 5)}`}
              style={{ borderColor: `${cert.accent}18` }}
            >
<div className="flex items-center justify-between">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background: `${cert.accent}15`,
                    border: `1px solid ${cert.accent}28`,
                  }}
                >
                  {cert.icon}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: `${cert.accent}12`,
                      color: cert.accent,
                      border: `1px solid ${cert.accent}25`,
                    }}
                  >
                    {cert.institution}
                  </span>
                  {cert.hours && (
                    <span className="text-xs text-slate-600 font-mono">{cert.hours}h</span>
                  )}
                </div>
              </div>
              <h3 className="font-semibold text-white text-sm leading-snug">{cert.title}</h3>
              <button
                disabled
                className="mt-auto flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg opacity-40 cursor-not-allowed w-fit"
                style={{
                  background: `${cert.accent}12`,
                  border: `1px solid ${cert.accent}20`,
                  color: cert.accent,
                }}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Ver certificado
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
