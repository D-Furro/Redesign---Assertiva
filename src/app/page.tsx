'use client';

import { useEffect, useRef } from 'react';
import { Navbar } from '@/components/Navbar';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Counter } from '@/components/Counter';
import { ParticleBackground } from '@/components/ParticleBackground';
import { useRipple } from '@/components/useRipple';
import {
  Building2,
  Factory,
  MonitorSmartphone,
  Tractor,
  Home,
  CreditCard,
  Briefcase,
  Users,
  Settings,
  LineChart,
  Target,
  FileCheck,
  ShieldCheck,
  PhoneCall,
  Search,
  MessageCircle,
  Mail,
  Smartphone,
  MapPin,
  CalendarCheck,
  ClipboardList,
  Activity,
  Award
} from 'lucide-react';

// ── Parallax hook ──────────────────────────────────────────────────────────
function useParallax(speed: number = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const scrollY = window.scrollY;
      el.style.transform = `translateY(${scrollY * speed}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);
  return ref;
}

// ── WhatsApp Floating Button ──────────────────────────────────────────────
const WhatsAppButton = () => {
  const ripple = useRipple();
  return (
    <a
      href="https://wa.me/5527981282337"
      target="_blank"
      rel="noopener noreferrer"
      onClick={ripple}
      className="fixed bottom-6 right-6 z-[999] bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 flex items-center justify-center group overflow-hidden"
      aria-label="Fale conosco no WhatsApp"
    >
      <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:-right-1 before:border-4 before:border-transparent before:border-l-gray-900">
        Fale com um consultor
      </span>
    </a>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  const ripple = useRipple();
  const heroTextRef = useParallax(0.12);
  const heroBgRef = useParallax(0.22);

  return (
    <>
      <Navbar />
      <main>

        {/* ══════════ HERO ══════════ */}
        <section id="inicio" className="hero">
          {/* Particle canvas */}
          <ParticleBackground />

          {/* Parallax bg layer */}
          <div ref={heroBgRef} className="hero-bg">
            <div className="hero-grid-pattern" />
            <svg viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M100 600 L300 400 L500 500 L700 250 L900 350 L1100 100"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                style={{ color: 'rgba(0,229,138,0.3)' }}
              />
              <path
                d="M1100 100 L1060 140 M1100 100 L1140 140"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                style={{ color: 'rgba(0,229,138,0.5)' }}
              />
            </svg>
          </div>
          <div className="hero-accent-line" />

          {/* Parallax text layer */}
          <div ref={heroTextRef} className="container" style={{ position: 'relative', zIndex: 2 }}>
            <ScrollReveal direction="up">
              <span className="hero-overline">Especialista em Cobrança Humanizada</span>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={1}>
              <h1 className="hero-title">
                Para seu crédito{' '}
                <span className="highlight">render</span>{' '}
                <span className="highlight-green">mais</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={2}>
              <p className="hero-subtitle">
                Sua parceira em recuperação de crédito com <strong>Assertiva Multicanalidade</strong>.
                Combinamos a solidez de 20 anos de mercado com ferramentas digitais,
                inteligência artificial e mais de 250 milhões de dados para localizar
                e negociar com assertividade.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={3}>
              <div className="hero-ctas">
                <a
                  href="https://wa.me/5527981282337"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={ripple}
                  className="btn btn-whatsapp btn-lg"
                >
                  <Smartphone className="w-5 h-5 mr-2" />
                  Fale pelo WhatsApp
                </a>
                <a href="#solucoes" onClick={ripple} className="btn btn-secondary btn-lg">
                  Nossas Soluções
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="fade" delay={4}>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="hero-stat-value"><Counter end={20} suffix="+" /></div>
                  <div className="hero-stat-label">Anos de Experiência</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value"><Counter end={250} suffix="MM" /></div>
                  <div className="hero-stat-label">Dados na Base</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value">24x7</div>
                  <div className="hero-stat-label">Autoatendimento</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════ CLIENTES PARCEIROS ══════════ */}
        <section className="section partners-section py-16">
          <div className="container">
            <ScrollReveal direction="up">
              <div className="flex flex-col items-center mb-10">
                <span className="section-label" style={{ justifyContent: 'center' }}>Confiança &amp; Credibilidade</span>
                <p className="text-center font-semibold max-w-2xl text-sm leading-relaxed mt-2" style={{ color: 'var(--gray-400)' }}>
                  Especialistas em recuperação de ativos de grandes cooperativas e bancos
                </p>
              </div>
            </ScrollReveal>

            <div className="partners-grid grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-items-center">
              {[
                { src: '/logos/logo_1_banestes_final.png', alt: 'Banestes Logo' },
                { src: '/logos/logo_4_sicoob_final.png', alt: 'Sicoob Logo' },
                { src: '/logos/logo_5_sicredi_final.png', alt: 'Sicredi Logo' },
                { src: '/logos/logo_2_grupo_lima_final.png', alt: 'Grupo LIMA Logo', h: 'h-16' },
                { src: '/logos/logo_3_horizontes_final.png', alt: 'Horizontes Fibra Logo' },
              ].map(({ src, alt, h = 'h-12' }, i) => (
                <ScrollReveal key={src} direction="scale" delay={i + 1}>
                  <div className="partner-card-wrap" style={{ background: '#ffffff', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: '20px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', aspectRatio: '16/9' }}>
                    <img src={src} alt={alt} className={`w-auto ${h} object-contain opacity-90 hover:opacity-100 transition-opacity`} />
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal direction="up" delay={3}>
              <div className="sicredi-notice mt-24 p-6 rounded-2xl">
                <p className="text-center text-sm max-w-4xl mx-auto leading-relaxed" style={{ color: 'var(--gray-300)' }}>
                  Estamos cadastrados no <strong style={{ color: 'var(--green-400)' }}>CAS (Centro Administrativo do SICREDI)</strong>, possibilitando
                  mais de 100 cooperativas nos contratar de imediato. Nosso KNOW HOW na
                  recuperação de ativos de Cooperativas nos destaca há mais de 6 anos.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════ SEGMENTOS ══════════ */}
        <section id="segmentos" className="section segmento">
          <div className="container">
            <ScrollReveal direction="up">
              <span className="section-label">Onde Atuamos</span>
              <h2 className="section-title">
                Segmentos <strong>Atendidos</strong>
              </h2>
            </ScrollReveal>

            <div className="segmento-grid mt-12">
              {[
                { Icon: Building2, label: 'Seguros & Consórcio' },
                { Icon: Briefcase, label: 'Consignado' },
                { Icon: CreditCard, label: 'Cartões' },
                { Icon: Factory, label: 'Varejo & Maquinário' },
                { Icon: Home, label: 'Imobiliário, IPTU & IPVA' },
                { Icon: Tractor, label: 'Pesados e Agrícola' },
              ].map(({ Icon, label }, i) => (
                <ScrollReveal key={label} direction={i % 2 === 0 ? 'left' : 'right'} delay={i + 1}>
                  <div className="feature-card-modern card-neu">
                    <Icon style={{ color: 'var(--green-400)', width: 40, height: 40, marginBottom: 16 }} />
                    <h4 style={{ color: 'var(--white)' }}>{label}</h4>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ SERVICOS ══════════ */}
        <section id="solucoes" className="section">
          <div className="container">
            <ScrollReveal direction="up">
              <span className="section-label">Nossos Serviços</span>
              <h2 className="section-title">
                Soluções completas para sua <strong>saúde financeira</strong>
              </h2>
            </ScrollReveal>

            <div className="services-grid mt-12">
              <ScrollReveal direction="left" delay={1}>
                <div className="service-card card-neu">
                  <PhoneCall className="service-icon" style={{ color: 'var(--white)' }} />
                  <h3>Tele Cobrança</h3>
                  <p>Equipe altamente treinada para abordagens focadas em conversão respeitosa.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={2}>
                <div className="service-card card-neu">
                  <Target className="service-icon" style={{ color: 'var(--white)' }} />
                  <h3>Cobrança Amigável / Judicial</h3>
                  <p>Estratégias escalonadas para cada perfil de endividamento, evitando judicialização precoce quando possível.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={3}>
                <div className="service-card card-neu">
                  <ShieldCheck className="service-icon" style={{ color: 'var(--white)' }} />
                  <h3>Apreensão e Remoção</h3>
                  <p>Procedimento legal assistido para recuperação de garantias com inteligência logística.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={4}>
                <div className="service-card card-neu">
                  <FileCheck className="service-icon" style={{ color: 'var(--white)' }} />
                  <h3>Gestão de Documentos</h3>
                  <p>Armazenamento, higienização e controle absoluto do ciclo documental envolvido nos processos.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={5}>
                <div className="service-card col-span-1 md:col-span-2" style={{ background: 'linear-gradient(135deg, var(--navy-700), var(--navy-600))', border: '1px solid rgba(0,229,138,0.2)', color: 'white', boxShadow: 'var(--shadow-green)' }}>
                  <MapPin style={{ color: 'var(--green-400)', width: 52, height: 52, background: 'rgba(0,229,138,0.15)', borderRadius: 8, padding: 12, marginBottom: 20 }} />
                  <h3 style={{ color: 'var(--white)' }}>Visita Externa (Diferencial)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm" style={{ color: 'var(--gray-300)' }}>
                    <div className="flex items-start gap-2"><div style={{ background: 'var(--green-500)', borderRadius: '50%', padding: 4, display: 'inline-flex' }}><MapPin style={{ width: 14, height: 14, color: 'var(--navy-900)' }} /></div> <span><strong style={{ color: 'var(--white)' }}>Capilaridade:</strong> Equipe fidelizada em todo território nacional.</span></div>
                    <div className="flex items-start gap-2"><div style={{ background: 'var(--green-500)', borderRadius: '50%', padding: 4, display: 'inline-flex' }}><ClipboardList style={{ width: 14, height: 14, color: 'var(--navy-900)' }} /></div> <span><strong style={{ color: 'var(--white)' }}>Relatórios:</strong> Status da visita, fotos do local e parecer conclusivo.</span></div>
                    <div className="flex items-start gap-2"><div style={{ background: 'var(--green-500)', borderRadius: '50%', padding: 4, display: 'inline-flex' }}><CalendarCheck style={{ width: 14, height: 14, color: 'var(--navy-900)' }} /></div> <span><strong style={{ color: 'var(--white)' }}>Agenda:</strong> Perfil do cliente e situação in loco do contrato.</span></div>
                    <div className="flex items-start gap-2"><div style={{ background: 'var(--green-500)', borderRadius: '50%', padding: 4, display: 'inline-flex' }}><Users style={{ width: 14, height: 14, color: 'var(--navy-900)' }} /></div> <span><strong style={{ color: 'var(--white)' }}>Gestão:</strong> Feedback imediato do cliente e confirmação de pagamento.</span></div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ COBRANÇA DIGITAL & SALT ══════════ */}
        <section id="digital" className="section bg-dark text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full filter blur-3xl opacity-15 transform translate-x-1/2 -translate-y-1/2" style={{ background: 'var(--green-500)' }}></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full filter blur-3xl opacity-15 transform -translate-x-1/2 translate-y-1/2" style={{ background: 'var(--navy-400)' }}></div>

          <div className="container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="text-left">
                <ScrollReveal direction="left">
                  <span className="section-label">Plataforma SALT</span>
                  <h2 className="section-title" style={{ color: 'var(--white)' }}>
                    Cobrança Automática{' '}
                    <strong style={{ background: 'linear-gradient(135deg, var(--green-400), var(--navy-300))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                      Digital 2X + Mais Eficiente
                    </strong>
                  </h2>
                  <p style={{ color: 'var(--gray-300)', marginBottom: 32, maxWidth: 480 }}>
                    A plataforma de negociação automatizada mais eficiente do mercado. Mais do que o dobro da performance operando nas mesmas carteiras graças ao uso intensivo de <strong>análise de dados com Inteligência Artificial</strong>.
                  </p>
                </ScrollReveal>

                <div className="space-y-6">
                  {[
                    { Icon: Activity, title: 'Índices Maiores de Recuperação', desc: 'Maior retorno a cada disparo, sem aumentar o volume de SMS ou custos com telecom.' },
                    { Icon: MonitorSmartphone, title: 'Experiência Omnichannel', desc: 'Canais integrados (WEB, WhatsApp, Voz Sintetizada) reduzindo radicalmente a necessidade de PAs físicas.' },
                    { Icon: Search, title: 'Robô 24h sem erros', desc: 'Atendimento robotizado 24 horas por dia, 7 dias por semana, sem intervenção humana. Hospedagem IBM/AWS.' },
                  ].map(({ Icon, title, desc }, i) => (
                    <ScrollReveal key={title} direction="left" delay={i + 1}>
                      <div className="flex items-start gap-4">
                        <div style={{ background: 'rgba(0,229,138,0.12)', padding: 12, borderRadius: 10, border: '1px solid rgba(0,229,138,0.2)', flexShrink: 0 }}>
                          <Icon style={{ color: 'var(--green-400)', width: 22, height: 22 }} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBottom: 4, color: 'var(--white)' }}>{title}</h4>
                          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-400)' }}>{desc}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              {/* Device Mockup */}
              <ScrollReveal direction="right" delay={2}>
                <div className="flex justify-center lg:justify-end mt-12 lg:mt-0">
                  <div className="device-mockup">
                    <div className="device-mockup-speaker"></div>
                    <div className="device-mockup-screen">
                      <div className="text-center mb-6">
                        <div className="font-bold text-xl mb-2 flex items-center justify-center gap-1" style={{ color: '#0a4f8c' }}>
                          <Activity className="w-5 h-5" style={{ color: '#00a651' }} />
                          Assertiva
                        </div>
                        <p className="font-bold text-xs" style={{ color: '#f97316' }}>OLÁ EDUARDO!</p>
                        <p className="text-xs font-semibold leading-tight" style={{ color: '#fb923c' }}>CONFIRA NOVAS CONDIÇÕES SEM CONSUMIR SEU PLANO 3G/4G.</p>
                      </div>
                      <h3 className="text-lg font-bold text-center leading-tight mb-6" style={{ color: '#1a1a2e' }}>Aproveite os descontos especiais para quitar os seus débitos!</h3>
                      <div className="mockup-input-wrapper">
                        <p className="text-xs mb-2 font-bold" style={{ color: '#64748b' }}>Complete seu CPF abaixo:</p>
                        <input type="text" value="384.281.***-**" readOnly className="mockup-input" />
                      </div>
                      <button className="w-full font-bold py-3 rounded-lg mb-4 transition-colors" style={{ background: '#f97316', color: 'white' }}>
                        BUSCAR OFERTAS
                      </button>
                      <div className="mt-auto pb-6 text-center">
                        <p className="text-sm font-bold" style={{ color: '#334155' }}>Fácil de usar</p>
                        <p className="text-xs" style={{ color: '#64748b' }}>Interface leve e simples.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ FERRAMENTAS & FLUXOGRAMA (BENTO GRID) ══════════ */}
        <section className="section bg-light py-20">
          <div className="container">
            <ScrollReveal direction="up">
              <div className="text-center mb-16">
                <span className="section-label mx-auto" style={{ justifyContent: 'center' }}>Multicanalidade</span>
                <h2 className="section-title">
                  O ecossistema perfeito de <strong>Gestão de Ferramentas</strong>
                </h2>
              </div>
            </ScrollReveal>

            <div className="bento-grid">
              {/* Box 1: Ferramentas Digitais */}
              <ScrollReveal direction="left" delay={1}>
                <div className="bento-card card-neu">
                  <div className="flex gap-4 items-center mb-6">
                    <div style={{ padding: 10, background: 'rgba(43,130,212,0.15)', borderRadius: 10, border: '1px solid rgba(43,130,212,0.2)' }}>
                      <MessageCircle style={{ width: 22, height: 22, color: 'var(--navy-300)' }} />
                    </div>
                    <h3 className="text-xl font-bold m-0" style={{ color: 'var(--white)' }}>Ferramenta Digital</h3>
                  </div>
                  <p style={{ color: 'var(--gray-300)', fontSize: 'var(--text-sm)', marginBottom: 24 }}>
                    Envolvemos o devedor omnicanalmente, sempre respeitando e gerando conforto e transparência:
                  </p>
                  <ul className="space-y-4">
                    {[
                      { Icon: MessageCircle, label: 'Chat Online', bg: 'rgba(43,130,212,0.15)', color: 'var(--navy-300)' },
                      { Icon: Mail, label: 'Notificações por E-mail Extrajudicial', bg: 'rgba(239,68,68,0.15)', color: '#f87171' },
                      { Icon: Settings, label: 'Facebook & Redes Sociais', bg: 'rgba(99,102,241,0.15)', color: '#a78bfa' },
                      { Icon: Smartphone, label: 'Negociação 100% WhatsApp', bg: 'rgba(0,192,122,0.15)', color: 'var(--green-400)' },
                      { Icon: MessageCircle, label: 'SMS Inteligente com Link', bg: 'rgba(100,116,139,0.15)', color: 'var(--gray-300)' },
                    ].map(({ Icon, label, bg, color }) => (
                      <li key={label} className="flex items-center gap-3 text-sm font-medium" style={{ color: 'var(--gray-200)' }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon style={{ width: 14, height: 14, color }} />
                        </div>
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Box 2: Gestão 360 */}
              <ScrollReveal direction="up" delay={2}>
                <div className="bento-card card-neu">
                  <div className="flex gap-4 items-center mb-6">
                    <div style={{ padding: 10, background: 'rgba(0,192,122,0.15)', borderRadius: 10, border: '1px solid rgba(0,192,122,0.2)' }}>
                      <Settings style={{ width: 22, height: 22, color: 'var(--green-400)' }} />
                    </div>
                    <h3 className="text-xl font-bold m-0" style={{ color: 'var(--white)' }}>Gestão 360º</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {[
                      { title: 'Priorização Automática', desc: 'Usando palavras chaves e hashtags. Preditivo com distribuição baseada em algoritmos inteligentes.' },
                      { title: 'Dashboards em Tempo Real', desc: 'Indicadores e acompanhamento de retorno das ações ativas. Monitoria completa com qualificação de atendimento.' },
                      { title: 'Automação de Fila', desc: 'Ordenação por canal, prioridade. Frases prontas, agendamento de retorno e controle rigoroso de Blacklist.' },
                    ].map(({ title, desc }) => (
                      <div key={title} style={{ borderLeft: '2px solid rgba(0,229,138,0.3)', paddingLeft: 12 }}>
                        <h5 style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--green-400)', marginBottom: 4 }}>{title}</h5>
                        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-400)', lineHeight: 'var(--leading-relaxed)' }}>{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Box 3: Neoway */}
              <ScrollReveal direction="right" delay={3}>
                <div className="bento-card dark" style={{ background: 'linear-gradient(135deg, var(--navy-950), var(--navy-900))' }}>
                  <div className="absolute opacity-10 -right-10 -bottom-10">
                    <Search style={{ width: 200, height: 200, color: 'var(--green-400)' }} />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold m-0 mb-6" style={{ color: 'var(--white)' }}>Plataforma Neoway</h3>
                    <p style={{ color: 'var(--gray-300)', fontSize: 'var(--text-sm)', marginBottom: 24 }}>
                      Pesquisa avançada com o <strong style={{ color: 'var(--white)' }}>SEARCH</strong>. Segmentamos, filtramos milhões de empresas e indivíduos.
                    </p>
                    <ul className="space-y-3">
                      {[
                        'Ativos e Variáveis de Inteligência',
                        'Pesquisa de Processos Judiciais',
                        'Modelagem por Cientistas de Dados',
                        'Enriquecimento (Serasa, CheckBem, etc)',
                      ].map((item) => (
                        <li key={item} className="flex gap-2 items-center text-xs" style={{ color: 'var(--gray-400)' }}>
                          <Target style={{ width: 12, height: 12, color: 'var(--green-400)', flexShrink: 0 }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>

              {/* Box 4: Flow */}
              <ScrollReveal direction="up" delay={4}>
                <div className="bento-card bento-card-wide">
                  <h3 className="text-2xl font-bold mb-8 text-center" style={{ color: 'var(--white)' }}>Fluxo Integrado de Cobrança 100% Digital</h3>
                  <div className="flow-track">
                    {[
                      { Icon: Activity, label: 'Seleção', desc: 'Inteligência Artificial analisa centenas de parâmetros (CPF, gênero, SCR, dívida).' },
                      { Icon: MessageCircle, label: 'Comunicação', desc: 'WhatsApp e SMS como réguas principais de impacto do devedor.' },
                      { Icon: Smartphone, label: 'Navegação Grátis', desc: 'Acesso 3G/4G patrocinado para não consumir o plano do usuário.' },
                      { Icon: LineChart, label: 'Fechamento Digital', desc: 'Ofertas dinâmicas via URL e emissão imediata do boleto.' },
                    ].map(({ Icon, label, desc }, i) => (
                      <>
                        <div key={label} className="flow-step">
                          <div className="flow-icon-circle">
                            <Icon style={{ width: 28, height: 28, color: 'var(--green-400)' }} />
                          </div>
                          <h5 className="font-bold text-sm" style={{ color: 'var(--white)' }}>{label}</h5>
                          <p style={{ fontSize: 10, color: 'var(--gray-500)', marginTop: 8 }}>{desc}</p>
                        </div>
                        {i < 3 && <div className="flow-connector" />}
                      </>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ DATA & BI ══════════ */}
        <section className="section py-20 bg-dark text-white">
          <div className="container">
            <div className="split-grid">
              <div>
                <ScrollReveal direction="left">
                  <span className="section-label">Governança e Transparência</span>
                  <h2 className="section-title" style={{ color: 'var(--white)' }}>
                    Relatórios, BI & <strong style={{ color: 'var(--navy-300)' }}>Qualidade</strong>
                  </h2>
                  <p style={{ color: 'var(--gray-400)', marginBottom: 32, marginTop: 24, maxWidth: 480 }}>
                    Mergulhe profundamente nos dados da sua carteira. Nossa Governança envolve <strong style={{ color: 'var(--white)' }}>Operações, Sistemas, Planejamento, RH, Control Desk e MIS</strong> trabalhando em sintonia.
                  </p>
                </ScrollReveal>

                <div className="feature-list">
                  {[
                    { title: 'Dashboards Google Data Studio', desc: 'Funil de engajamento online. KPIs de cliques, metas, idade/sexo. Totalmente conectado às suas campanhas.', accent: 'green' },
                    { title: 'API de Integração Simples', desc: 'Conectamos nossa plataforma SALT via Webhooks / Web Services ao seu legado: ERP, Data Warehouse, CRM do cliente.', accent: 'blue' },
                    { title: 'Monitoria de Qualidade', desc: 'Sistema de avaliação personalizado. Acompanhamento de evolução do colaborador (Team Feedback) em Real-Time.', accent: 'purple' },
                    { title: 'Treinamentos Rígidos', desc: 'Campanhas e dinâmicas motivacionais. Constante monitoria e avaliação (Individual/Equipe) para sustentar nossos valores.', accent: 'orange' },
                  ].map(({ title, desc, accent }, i) => (
                    <ScrollReveal key={title} direction={i % 2 === 0 ? 'left' : 'right'} delay={i + 1}>
                      <div className={`feature-item ${accent !== 'green' ? `accent-${accent}` : ''}`}>
                        <h4 className="font-bold text-lg" style={{ color: 'var(--white)' }}>{title}</h4>
                        <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--gray-400)' }}>{desc}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              <div className="stats-grid">
                <ScrollReveal direction="scale" delay={2}>
                  <div className="stat-card">
                    <div className="flex justify-between items-center mb-6">
                      <h5 className="font-bold text-sm" style={{ color: 'var(--white)' }}>Engajamento Hoje</h5>
                      <LineChart style={{ width: 18, height: 18, color: 'var(--gray-500)' }} />
                    </div>
                    <div className="flex gap-2 items-end h-24 mb-4">
                      {[33, 50, 75, 100, 85].map((h, i) => (
                        <div key={i} style={{ background: i === 4 ? 'var(--green-500)' : 'var(--navy-400)', width: '20%', height: `${h}%`, borderRadius: '4px 4px 0 0' }} />
                      ))}
                    </div>
                    <p style={{ color: 'var(--green-400)', fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      313 <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', fontFamily: 'var(--font-body)' }}>Validados</span>
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal direction="scale" delay={4}>
                  <div className="stat-card">
                    <div className="flex justify-between items-center mb-6">
                      <h5 className="font-bold text-sm" style={{ color: 'var(--white)' }}>Boletos Emitidos</h5>
                      <Award style={{ width: 18, height: 18, color: 'var(--gray-500)' }} />
                    </div>
                    <div style={{ position: 'relative', width: 96, height: 96, margin: '0 auto 16px' }}>
                      <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                        <path fill="none" strokeWidth="3" stroke="rgba(255,255,255,0.1)" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray="80, 100" stroke="var(--green-400)" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--text-lg)', color: 'var(--white)' }}>80%</div>
                    </div>
                    <p style={{ color: 'var(--green-400)', fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
                      84 <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', fontFamily: 'var(--font-body)' }}>Emitidos</span>
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ CARTÃO ASSERTIVA ══════════ */}
        <section className="section">
          <div className="container">
            <div className="card-showcase">
              <div className="absolute -right-20 -top-20 opacity-5 pointer-events-none">
                <CreditCard style={{ width: 320, height: 320, color: 'var(--green-400)' }} />
              </div>

              <div className="card-text">
                <ScrollReveal direction="left">
                  <span className="card-badge">Novidade Exclusiva</span>
                  <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: 'var(--white)' }}>
                    Cartão de Crédito <span style={{ color: 'var(--green-400)' }}>Assertiva</span>
                  </h2>
                  <ul className="space-y-4 mb-8">
                    {[
                      'Renegociação de 1 a 12 parcelas.',
                      'D+1 Dinheiro na conta.',
                      <><strong>Sem Onerar:</strong> Na plataforma SALT, quem paga a taxa é o seu cliente. As opções de pagamento já incluem as taxas sem onerar seu recebimento.</>,
                    ].map((text, i) => (
                      <li key={i} className="flex items-start gap-3 text-lg" style={{ color: 'var(--gray-300)' }}>
                        <div style={{ width: 8, height: 8, minWidth: 8, borderRadius: '50%', background: 'var(--green-400)', marginTop: 8, boxShadow: '0 0 8px rgba(0,229,138,0.5)' }} />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={ripple} className="btn btn-primary btn-lg">
                    Saiba mais sobre as taxas
                  </button>
                </ScrollReveal>
              </div>

              <div className="card-visual">
                <ScrollReveal direction="right" delay={2}>
                  <div className="credit-card-mockup">
                    <div className="flex justify-between items-start">
                      <span style={{ color: 'var(--white)', fontWeight: 700, fontSize: 'var(--text-xl)', letterSpacing: '0.1em', fontStyle: 'italic', opacity: 0.95 }}>Assertiva</span>
                      <Activity style={{ width: 28, height: 28, color: 'rgba(255,255,255,0.8)' }} />
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', marginBottom: 4 }}>0000 0000 0000 0000</div>
                      <div className="flex justify-between" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'var(--text-sm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        <span>Corporate</span>
                        <span>Ouro</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute w-full max-w-md mx-auto aspect-[1.58] rounded-2xl shadow-xl p-6 top-10 left-10 md:left-20 -z-10 transform rotate-6 opacity-60 blur-[1px]" style={{ background: 'linear-gradient(135deg, var(--navy-600), var(--navy-500))' }} />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ COMO FUNCIONA ══════════ */}
        <section className="section steps">
          <div className="container">
            <ScrollReveal direction="up">
              <div className="text-center mb-16">
                <span className="section-label mx-auto" style={{ justifyContent: 'center' }}>Metodologia</span>
                <h2 className="section-title">
                  Processo <strong>simples e eficaz</strong> em 3 passos
                </h2>
              </div>
            </ScrollReveal>

            <div className="steps-track">
              {[
                { n: 1, title: 'Sua Necessidade', desc: 'Avaliamos profundamente a estrutura e o perfil da dívida da sua carteira de inadimplentes com análise Neoway.' },
                { n: 2, title: 'Acelerador SALT', desc: 'Seus clientes entram em nossa esteira de contato via SMS, Web, Chat e Voz 24h por dia para rápida conversão.' },
                { n: 3, title: 'Monitoria & Retorno', desc: 'Acompanhe todos os KPIs no Data Studio. Devedor paga diretamente, taxas calculadas automaticamente.' },
              ].map(({ n, title, desc }, i) => (
                <ScrollReveal key={n} direction="scale" delay={i + 1}>
                  <div className="step-item">
                    <div className="step-marker">{n}</div>
                    <div className="step-content">
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CONTATO ══════════ */}
        <section id="contato" className="section bg-dark">
          <div className="container">
            <ScrollReveal direction="up">
              <div className="text-center mb-16">
                <span className="section-label mx-auto" style={{ justifyContent: 'center' }}>Contato</span>
                <h2 className="section-title" style={{ color: 'var(--white)' }}>
                  Entre em <strong style={{ color: 'var(--green-400)' }}>contato</strong>
                </h2>
                <p style={{ color: 'var(--gray-400)', maxWidth: 520, margin: '16px auto 0' }}>
                  Estamos esperando para te ajudar. Descubra como a Assertiva RC fará o seu crédito render mais.
                </p>
              </div>
            </ScrollReveal>

            <div className="contact-grid">
              <ScrollReveal direction="left">
                <div className="contact-info space-y-8">
                  {/* Telefone */}
                  <div className="contact-item">
                    <div className="contact-icon"><PhoneCall style={{ width: 20, height: 20 }} /></div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: 'var(--white)' }}>Telefone</h4>
                      <p style={{ color: 'var(--gray-400)', fontSize: 'var(--text-sm)' }}>(27) 2142 1092</p>
                      <p style={{ color: 'var(--gray-400)', fontSize: 'var(--text-sm)' }}>(27) 2142 1107</p>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="contact-item">
                    <div className="contact-icon" style={{ background: 'rgba(37,211,102,0.15)', borderColor: 'rgba(37,211,102,0.25)', color: '#25D366' }}>
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 22, height: 22 }}>
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: 'var(--white)' }}>WhatsApp Oficial</h4>
                      <a href="https://wa.me/5527981282337" target="_blank" rel="noopener noreferrer"
                        style={{ color: '#25D366', fontSize: 'var(--text-sm)', transition: 'opacity 0.2s' }}
                        onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
                        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                        (27) 98128-2337
                      </a>
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="contact-item">
                    <div className="contact-icon" style={{ background: 'rgba(225,48,108,0.12)', borderColor: 'rgba(225,48,108,0.25)', color: '#e1306c' }}>
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 22, height: 22 }}>
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: 'var(--white)' }}>Instagram</h4>
                      <a href="https://www.instagram.com/assertiva_recuperacaodecredito/" target="_blank" rel="noopener noreferrer"
                        style={{ color: '#e1306c', fontSize: 'var(--text-sm)', transition: 'opacity 0.2s' }}
                        onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
                        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                        @assertiva_recuperacaodecredito
                      </a>
                    </div>
                  </div>

                  {/* Localização */}
                  <div className="contact-item">
                    <div className="contact-icon"><MapPin style={{ width: 20, height: 20 }} /></div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: 'var(--white)' }}>Localização</h4>
                      <p style={{ color: 'var(--gray-400)', fontSize: 'var(--text-sm)' }}>Espírito Santo, Brasil</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={1}>
                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 gap-6">
                    <div className="form-group">
                      <label htmlFor="name" className="text-sm font-bold" style={{ color: 'var(--gray-200)' }}>Seu Nome / Razão Social</label>
                      <input type="text" id="name" placeholder="Como devemos chamá-lo" className="form-input" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email" className="text-sm font-bold" style={{ color: 'var(--gray-200)' }}>E-mail Corporativo</label>
                      <input type="email" id="email" placeholder="contato@empresa.com" className="form-input" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone" className="text-sm font-bold" style={{ color: 'var(--gray-200)' }}>Telefone / WhatsApp</label>
                      <input type="tel" id="phone" placeholder="(XX) 99999-9999" className="form-input" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="message" className="text-sm font-bold" style={{ color: 'var(--gray-200)' }}>Mensagem Curta</label>
                      <textarea id="message" rows={4} placeholder="Como a Assertiva pode auxiliar a sua carteira?" className="form-input" style={{ resize: 'none' }} />
                    </div>
                    <button
                      type="submit"
                      onClick={ripple}
                      className="btn btn-primary btn-lg w-full mt-2"
                      style={{ width: '100%', boxShadow: 'var(--shadow-green)' }}
                    >
                      Solicitar Contato
                    </button>
                  </div>
                </form>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ FOOTER ══════════ */}
        <footer className="footer">
          <div className="container py-12">
            <div className="footer-grid">
              <div className="footer-brand">
                <div className="text-2xl font-bold flex items-center gap-2 mb-6">
                  <Activity style={{ width: 32, height: 32, color: 'var(--green-400)' }} />
                  <span style={{ color: 'var(--white)' }}>Assertiva</span>
                </div>
                <p>Especialista em Cobrança Humanizada. Integrando pessoas e soluções digitais em um modelo único 24/7.</p>
                <div className="footer-social">
                  <a href="https://www.instagram.com/assertiva_recuperacaodecredito/" target="_blank" rel="noopener noreferrer">
                    <Target style={{ width: 18, height: 18 }} />
                  </a>
                  <a href="https://wa.me/5527981282337" target="_blank" rel="noopener noreferrer">
                    <Smartphone style={{ width: 18, height: 18 }} />
                  </a>
                </div>
              </div>

              <div>
                <h4>Site</h4>
                <div className="footer-links">
                  <a href="#inicio">Início</a>
                  <a href="#segmentos">Áreas de Atuação</a>
                  <a href="#solucoes">Serviços e Soluções</a>
                  <a href="#digital">Tecnologia SALT</a>
                  <a href="#contato">Fale Conosco</a>
                </div>
              </div>

              <div>
                <h4>Atendimento</h4>
                <div className="footer-links">
                  <a href="tel:+552721421092" className="flex items-center gap-2"><PhoneCall style={{ width: 14, height: 14 }} /> (27) 2142 1092</a>
                  <a href="https://wa.me/5527981282337" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><Smartphone style={{ width: 14, height: 14 }} /> Chat WhatsApp</a>
                  <span className="flex items-center gap-2 text-sm mt-4" style={{ color: 'var(--gray-400)' }}><MapPin style={{ width: 14, height: 14 }} /> Espírito Santo, BR</span>
                </div>
              </div>
            </div>

            <div className="footer-bottom mt-16 pt-8">
              <span>© {new Date().getFullYear()} Assertiva Multicanalidade - RC. Todos os direitos reservados.</span>
              <span>
                Desenvolvido por{' '}
                <a href="#" target="_blank" rel="noopener noreferrer">DNS Consulting</a>
              </span>
            </div>
          </div>
        </footer>

        <WhatsAppButton />
      </main>
    </>
  );
}
