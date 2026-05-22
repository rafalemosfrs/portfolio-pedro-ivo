import { useState, useEffect } from 'react'

const TYPING_WORDS = ['Java Developer', 'API RESTful', 'Microsserviços', 'Spring Boot', 'React', 'Node.js']

const CODE_SNIPPET = `@RestController
@RequestMapping("/api/v1")
public class UserController {

  @Autowired
  private UserService service;

  @GetMapping("/users/{id}")
  public ResponseEntity<UserDTO>
    getUser(@PathVariable Long id) {
    return ResponseEntity.ok(
      service.findById(id)
    );
  }
}`

function TypingAnimation() {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = TYPING_WORDS[wordIndex]
    let timeout

    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 90)
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 50)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setWordIndex((i) => (i + 1) % TYPING_WORDS.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, wordIndex])

  return (
    <span className="text-red-500 font-mono">
      {displayed}
      <span className="animate-typing border-r-2 border-red-500 ml-0.5">&nbsp;</span>
    </span>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
<div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(153,27,27,0.2) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.1) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
<div className="flex flex-col gap-6">
<div className="inline-flex items-center gap-2 self-start">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-sm text-slate-400 font-medium tracking-wide uppercase">
                Disponível para oportunidades
              </span>
            </div>
<div className="text-lg font-mono text-slate-400 h-7">
              <TypingAnimation />
            </div>
<h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
              Desenvolvedor focado em{' '}
              <span className="text-gradient-red">soluções escaláveis</span>,{' '}
              APIs robustas e tecnologia{' '}
              <span className="text-gradient-red">bem estruturada</span>.
            </h1>
<p className="text-lg text-slate-400 leading-relaxed max-w-xl">
              Especialista em desenvolvimento com <strong className="text-white">Java</strong>,
              criação de <strong className="text-white">APIs RESTful</strong>,{' '}
              <strong className="text-white">microsserviços</strong> e integração entre sistemas,
              com experiência também em React e Node.js.
            </p>
<div className="flex flex-wrap gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Fortaleza, CE
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2" />
                </svg>
                Serasa Experian
              </span>
            </div>
<div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#projetos"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projetos')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                Ver projetos
              </a>
              <a
                href="#contato"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-secondary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Falar comigo
              </a>
            </div>
          </div>
<div className="flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-lg animate-float"
              style={{ animationDuration: '7s' }}
            >
<div
                className="absolute inset-0 rounded-2xl blur-3xl opacity-30"
                style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.6) 0%, transparent 70%)' }}
              />
<div
                className="relative glass-card p-0 overflow-hidden"
                style={{ boxShadow: '0 0 60px rgba(220,38,38,0.12), 0 20px 60px rgba(0,0,0,0.6)' }}
              >
<div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-50" />
                  <div className="w-3 h-3 rounded-full bg-green-500 opacity-50" />
                  <span className="ml-2 text-xs text-slate-500 font-mono">UserController.java</span>
                </div>
<pre
                  className="px-5 py-4 text-xs font-mono leading-relaxed overflow-x-auto"
                  style={{ color: '#94a3b8' }}
                >
                  {CODE_SNIPPET.split('\n').map((line, i) => (
                    <div key={i} className="flex">
                      <span className="select-none w-6 text-right mr-4 text-slate-700 text-xs">{i + 1}</span>
                      <span
                        style={{
                          color: line.includes('@') ? '#ef4444' :
                            line.includes('public') || line.includes('private') || line.includes('return') ? '#60a5fa' :
                            line.includes('ResponseEntity') || line.includes('UserDTO') || line.includes('UserService') ? '#34d399' :
                            '#94a3b8'
                        }}
                      >
                        {line}
                      </span>
                    </div>
                  ))}
                </pre>
<div className="px-5 pb-4 pt-2 border-t border-white/5 flex flex-wrap gap-2">
                  {['Spring Boot', 'REST API', 'Java 21', 'Swagger'].map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              </div>
<div
                className="absolute -top-4 -right-4 glass text-xs font-semibold px-3 py-2 rounded-lg text-white"
                style={{ boxShadow: '0 0 20px rgba(220,38,38,0.2)' }}
              >
                <span className="text-red-400">✓</span> Serasa Experian
              </div>
              <div
                className="absolute -bottom-4 -left-4 glass text-xs font-semibold px-3 py-2 rounded-lg text-white"
                style={{ boxShadow: '0 0 20px rgba(220,38,38,0.2)' }}
              >
                <span className="text-red-400">{'{ }'}</span> Clean Code
              </div>
            </div>
          </div>
        </div>
<div className="flex justify-center mt-20">
          <button
            onClick={() => document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-600 to-transparent animate-pulse" />
          </button>
        </div>
      </div>
    </section>
  )
}
