import { useReveal } from '../hooks/useReveal'

const SKILL_CATEGORIES = [
  {
    title: 'Back-end',
    color: '#ef4444',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Spring Boot', level: 85 },
      { name: 'APIs RESTful', level: 88 },
      { name: 'Microsserviços', level: 78 },
    ],
  },
  {
    title: 'Front-end',
    color: '#ef4444',
    skills: [
      { name: 'React', level: 72 },
      { name: 'JavaScript', level: 75 },
      { name: 'HTML & CSS', level: 80 },
    ],
  },
  {
    title: 'Runtime & Serviços',
    color: '#ef4444',
    skills: [
      { name: 'Node.js', level: 70 },
    ],
  },
  {
    title: 'Banco de Dados',
    color: '#ef4444',
    skills: [
      { name: 'SQL Relacional', level: 82 },
      { name: 'Modelagem de Dados', level: 78 },
      { name: 'Integração BD', level: 80 },
    ],
  },
  {
    title: 'Ferramentas',
    color: '#ef4444',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Swagger / OpenAPI', level: 80 },
      { name: 'Deploy', level: 72 },
    ],
  },
  {
    title: 'Boas Práticas',
    color: '#ef4444',
    skills: [
      { name: 'Clean Code', level: 85 },
      { name: 'Arquitetura em Camadas', level: 82 },
      { name: 'Documentação Técnica', level: 80 },
    ],
  },
]

const TECH_CHIPS = [
  'Java', 'Spring Boot', 'Spring MVC', 'JPA / Hibernate',
  'REST API', 'Microsserviços', 'Node.js', 'React',
  'JavaScript', 'HTML5', 'CSS3', 'SQL', 'Git', 'GitHub',
  'Swagger', 'OpenAPI', 'Clean Code', 'Deploy', 'Maven',
  'Arquitetura em Camadas', 'Documentação Técnica', 'Metodologia Ágil',
]

function SkillBar({ name, level, color }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-slate-200">{name}</span>
        <span className="text-xs text-slate-500 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${level}%`,
            background: `linear-gradient(90deg, ${color}99, ${color})`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" className="relative py-28 overflow-hidden" ref={ref}>
<div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(153,27,27,0.08) 0%, transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
<div className="flex flex-col gap-3 mb-16 reveal">
          <span className="text-red-500 text-sm font-semibold tracking-widest uppercase font-mono">
            // habilidades
          </span>
          <h2 className="section-title">
            Stack &{' '}
            <span className="text-gradient-red">Tecnologias</span>
          </h2>
          <p className="section-subtitle">
            Ferramentas e tecnologias que utilizo no dia a dia para construir soluções robustas e escaláveis.
          </p>
        </div>
<div className="flex flex-wrap gap-2.5 mb-16 reveal reveal-delay-1">
          {TECH_CHIPS.map((chip) => (
            <span
              key={chip}
              className="text-sm font-medium px-3 py-1.5 rounded-lg transition-all duration-300 cursor-default"
              style={{
                background: 'rgba(15,15,15,0.8)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#94a3b8',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(220,38,38,0.5)'
                e.currentTarget.style.color = '#f87171'
                e.currentTarget.style.boxShadow = '0 0 12px rgba(220,38,38,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.color = '#94a3b8'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {chip}
            </span>
          ))}
        </div>
<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.title}
              className={`glass-card p-6 flex flex-col gap-5 reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
<div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
                />
                <h3 className="font-bold text-white">{cat.title}</h3>
              </div>
<div className="flex flex-col gap-4">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} color={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
