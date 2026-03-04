'use client';

import { Navbar } from '@/components/Navbar';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Counter } from '@/components/Counter';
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
import Link from 'next/link';

// WhatsApp Floating Button Component
const WhatsAppButton = () => (
  <a
    href="https://wa.me/5527981282337" // Use user's real number if provided later
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-[999] bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
    aria-label="Fale conosco no WhatsApp"
  >
    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
    {/* Tooltip */}
    <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:-right-1 before:border-4 before:border-transparent before:border-l-gray-900">
      Fale com um consultor
    </span>
  </a>
);

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ══════════ HERO ══════════ */}
        <section id="inicio" className="hero">
          <div className="hero-bg">
            <div className="hero-grid-pattern" />
            <svg viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M100 600 L300 400 L500 500 L700 250 L900 350 L1100 100"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ color: 'var(--blue-700)' }}
              />
              <path
                d="M1100 100 L1060 140 M1100 100 L1140 140"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ color: 'var(--green-600)' }}
              />
            </svg>
          </div>
          <div className="hero-accent-line" />

          <div className="container">
            <ScrollReveal>
              <span className="hero-overline">Especialista em Cobrança Humanizada</span>
            </ScrollReveal>

            <ScrollReveal>
              <h1 className="hero-title">
                Para seu crédito{' '}
                <span className="highlight">render</span>{' '}
                <span className="highlight-green">mais</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal>
              <p className="hero-subtitle">
                Sua parceira em recuperação de crédito com <strong>Assertiva Multicanalidade</strong>.
                Combinamos a solidez de 20 anos de mercado com ferramentas digitais,
                inteligência artificial e mais de 250 milhões de dados para localizar
                e negociar com assertividade.
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="hero-ctas">
                <a
                  href="https://wa.me/5527981282337"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg"
                >
                  <Smartphone className="w-5 h-5 mr-2" />
                  Fale pelo WhatsApp
                </a>
                <a href="#solucoes" className="btn btn-secondary btn-lg">
                  Nossas Soluções
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="hero-stat-value">
                    <Counter end={20} suffix="+" />
                  </div>
                  <div className="hero-stat-label">Anos de Experiência</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-value">
                    <Counter end={250} suffix="MM" />
                  </div>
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
        <section className="section bg-light-alt partners-section py-16">
          <div className="container">
            <ScrollReveal>
              <div className="flex flex-col items-center mb-10">
                <span className="section-label">Confiança & Credibilidade</span>
                <p className="text-center font-semibold text-gray-500 max-w-2xl text-sm leading-relaxed mt-2">
                  Especialistas em recuperação de ativos de grandes cooperativas e bancos
                </p>
              </div>
            </ScrollReveal>

            <div className="partners-grid grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-items-center">
              {/* Logo 1: BANESTES */}
              <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-white/90 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 w-full aspect-video hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-default">
                <img src="/logos/logo_1_banestes_final.png" alt="Banestes Logo" className="w-auto h-12 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Logo 2: SICOOB */}
              <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-white/90 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 w-full aspect-video hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-default">
                <img src="/logos/logo_4_sicoob_final.png" alt="Sicoob Logo" className="w-auto h-12 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Logo 3: SICREDI */}
              <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-white/90 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 w-full aspect-video hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-default">
                <img src="/logos/logo_5_sicredi_final.png" alt="Sicredi Logo" className="w-auto h-12 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Logo 4: Grupo LIMA */}
              <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-white/90 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 w-full aspect-video hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-default">
                <img src="/logos/logo_2_grupo_lima_final.png" alt="Grupo LIMA Logo" className="w-auto h-16 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Logo 5: Horizontes Fibra */}
              <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-white/90 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 w-full aspect-video hover:shadow-md hover:scale-105 transition-all duration-300 group cursor-default">
                <img src="/logos/logo_3_horizontes_final.png" alt="Horizontes Fibra Logo" className="w-auto h-12 object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            <ScrollReveal>
              <div className="mt-24 bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                <p className="text-center text-sm text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
                  Estamos cadastrados no <strong className="text-green-600 dark:text-green-500">CAS (Centro Administrativo do SICREDI)</strong>, possibilitando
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
            <ScrollReveal>
              <span className="section-label">Onde Atuamos</span>
              <h2 className="section-title">
                Segmentos <strong>Atendidos</strong>
              </h2>
            </ScrollReveal>

            <div className="segmento-grid mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <ScrollReveal delay={1}>
                <div className="feature-card-modern">
                  <Building2 className="text-blue-600 w-10 h-10 mb-4" />
                  <h4>Seguros & Consórcio</h4>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={2}>
                <div className="feature-card-modern">
                  <Briefcase className="text-blue-600 w-10 h-10 mb-4" />
                  <h4>Consignado</h4>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={3}>
                <div className="feature-card-modern">
                  <CreditCard className="text-blue-600 w-10 h-10 mb-4" />
                  <h4>Cartões</h4>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={4}>
                <div className="feature-card-modern">
                  <Factory className="text-blue-600 w-10 h-10 mb-4" />
                  <h4>Varejo & Maquinário</h4>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={5}>
                <div className="feature-card-modern">
                  <Home className="text-blue-600 w-10 h-10 mb-4" />
                  <h4>Imobiliário, IPTU & IPVA</h4>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={6}>
                <div className="feature-card-modern">
                  <Tractor className="text-blue-600 w-10 h-10 mb-4" />
                  <h4>Pesados e Agrícola</h4>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ SERVICOS BASE ══════════ */}
        <section id="solucoes" className="section">
          <div className="container">
            <ScrollReveal>
              <span className="section-label">Nossos Serviços</span>
              <h2 className="section-title">
                Soluções completas para sua <strong>saúde financeira</strong>
              </h2>
            </ScrollReveal>

            <div className="services-grid mt-12">
              <ScrollReveal delay={1}>
                <div className="service-card">
                  <PhoneCall className="service-icon text-blue-600" />
                  <h3 className="text-gray-900 dark:text-white">Tele Cobrança</h3>
                  <p className="text-gray-600 dark:text-gray-300">Equipe altamente treinada para abordagens focadas em conversão respeitosa.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={2}>
                <div className="service-card">
                  <Target className="service-icon text-blue-600" />
                  <h3 className="text-gray-900 dark:text-white">Cobrança Amigável / Judicial</h3>
                  <p className="text-gray-600 dark:text-gray-300">Estratégias escalonadas para cada perfil de endividamento, evitando judicialização precoce quando possível.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={3}>
                <div className="service-card">
                  <ShieldCheck className="service-icon text-blue-600" />
                  <h3 className="text-gray-900 dark:text-white">Apreensão e Remoção</h3>
                  <p className="text-gray-600 dark:text-gray-300">Procedimento legal assistido para recuperação de garantias com inteligência logística.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={4}>
                <div className="service-card">
                  <FileCheck className="service-icon text-blue-600" />
                  <h3 className="text-gray-900 dark:text-white">Gestão de Documentos</h3>
                  <p className="text-gray-600 dark:text-gray-300">Armazenamento, higienização e controle absoluto do ciclo documental envolvido nos processos.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={5}>
                <div className="service-card col-span-1 md:col-span-2 bg-gradient-to-r from-blue-900 to-blue-700 text-white border-0 shadow-lg">
                  <MapPin className="service-icon text-green-400" />
                  <h3 className="text-white">Visita Externa (Diferencial)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm text-blue-100">
                    <div className="flex items-start gap-2"><div className="bg-green-500 rounded-full p-1"><MapPin className="w-4 h-4 text-black" /></div> <span><strong>Capilaridade:</strong> Equipe fidelizada em todo território nacional.</span></div>
                    <div className="flex items-start gap-2"><div className="bg-green-500 rounded-full p-1"><ClipboardList className="w-4 h-4 text-black" /></div> <span><strong>Relatórios:</strong> Status da visita, fotos do local e parecer conclusivo.</span></div>
                    <div className="flex items-start gap-2"><div className="bg-green-500 rounded-full p-1"><CalendarCheck className="w-4 h-4 text-black" /></div> <span><strong>Agenda:</strong> Perfil do cliente e situação in loco do contrato.</span></div>
                    <div className="flex items-start gap-2"><div className="bg-green-500 rounded-full p-1"><Users className="w-4 h-4 text-black" /></div> <span><strong>Gestão:</strong> Feedback imediato do cliente e confirmação de pagamento.</span></div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ COBRANÇA DIGITAL & SALT (NOVO) ══════════ */}
        <section id="digital" className="section bg-dark text-white relative overflow-hidden">
          {/* Decorative background shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>

          <div className="container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              <div className="text-left">
                <ScrollReveal>
                  <span className="section-label text-green-400 border-green-400">Plataforma SALT</span>
                  <h2 className="section-title text-white">
                    Cobrança Automática <strong className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">Digital 2X + Mais Eficiente</strong>
                  </h2>
                  <p className="text-gray-300 mb-8 max-w-xl">
                    A plataforma de negociação automatizada mais eficiente do mercado. Mais do que o dobro da performance operando nas mesmas carteiras graças ao uso intensivo de <strong>análise de dados com Inteligência Artificial</strong>.
                  </p>
                </ScrollReveal>

                <div className="space-y-6">
                  <ScrollReveal delay={1}>
                    <div className="flex items-start gap-4">
                      <div className="bg-white/10 p-3 rounded-lg"><Activity className="text-green-400 w-6 h-6" /></div>
                      <div>
                        <h4 className="text-lg font-semibold">Índices Maiores de Recuperação</h4>
                        <p className="text-sm text-gray-400">Maior retorno a cada disparo, sem aumentar o volume de SMS ou custos com telecom.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={2}>
                    <div className="flex items-start gap-4">
                      <div className="bg-white/10 p-3 rounded-lg"><MonitorSmartphone className="text-green-400 w-6 h-6" /></div>
                      <div>
                        <h4 className="text-lg font-semibold">Experiência Omnichannel</h4>
                        <p className="text-sm text-gray-400">Canais integrados (WEB, WhatsApp, Voz Sintetizada) reduzindo radicalmente a necessidade de PA&apos;s físicas.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal delay={3}>
                    <div className="flex items-start gap-4">
                      <div className="bg-white/10 p-3 rounded-lg"><Search className="text-green-400 w-6 h-6" /></div>
                      <div>
                        <h4 className="text-lg font-semibold">Robô 24h sem erros</h4>
                        <p className="text-sm text-gray-400">Atendimento robotizado 24 horas por dia, 7 dias por semana, sem intervenção humana. Hospedagem IBM/AWS.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>

              {/* CSS-based Mobile Device Mockup */}
              <ScrollReveal delay={5}>
                <div className="flex justify-center lg:justify-end mt-12 lg:mt-0">
                  <div className="device-mockup">
                    {/* Speaker slot */}
                    <div className="device-mockup-speaker"></div>
                    {/* Screen Content */}
                    <div className="device-mockup-screen">
                      <div className="text-center mb-6">
                        <div className="text-blue-700 font-bold text-xl mb-2 flex items-center justify-center gap-1">
                          <Activity className="w-5 h-5 text-green-500" />
                          Assertiva
                        </div>
                        <p className="text-orange-500 font-bold text-xs">OLÁ EDUARDO!</p>
                        <p className="text-xs font-semibold leading-tight text-orange-400">CONFIRA NOVAS CONDIÇÕES SEM CONSUMIR SEU PLANO 3G/4G.</p>
                      </div>

                      <h3 className="text-lg font-bold text-center leading-tight mb-6">Aproveite os descontos especiais para quitar os seus débitos!</h3>

                      <div className="mockup-input-wrapper">
                        <p className="text-xs text-gray-500 mb-2 font-bold">Complete seu CPF abaixo:</p>
                        <input type="text" value="384.281.***-**" readOnly className="mockup-input" />
                      </div>

                      <button className="w-full bg-orange-500 hover:bg-orange-600 transition-colors text-white font-bold py-3 rounded-lg mb-4">
                        BUSCAR OFERTAS
                      </button>

                      <div className="mt-auto pb-6 text-center">
                        <p className="text-sm font-bold opacity-80">Fácil de usar</p>
                        <p className="text-xs text-gray-500">Interface leve e simples.</p>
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
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="section-label mx-auto">Multicanalidade</span>
                <h2 className="section-title">
                  O ecossistema perfeito de <strong>Gestão de Ferramentas</strong>
                </h2>
              </div>
            </ScrollReveal>

            <div className="bento-grid">

              {/* Box 1: Ferramentas Digitais */}
              <ScrollReveal delay={1}>
                <div className="bento-card">
                  <div className="flex gap-4 items-center mb-6">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                      <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-bold m-0 text-gray-900 dark:text-white">Ferramenta Digital</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
                    Envolvemos o devedor omnicanalmente, sempre respeitando e gerando conforto e transparência:
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-sm font-medium text-gray-800 dark:text-gray-200"><div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center"><MessageCircle className="w-4 h-4 text-blue-700" /></div> Chat Online</li>
                    <li className="flex items-center gap-3 text-sm font-medium text-gray-800 dark:text-gray-200"><div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center"><Mail className="w-4 h-4 text-red-700" /></div> Notificações por E-mail Extrajudicial</li>
                    <li className="flex items-center gap-3 text-sm font-medium text-gray-800 dark:text-gray-200"><div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center"><Settings className="w-4 h-4 text-blue-800" /></div> Facebook & Redes Sociais</li>
                    <li className="flex items-center gap-3 text-sm font-medium text-gray-800 dark:text-gray-200"><div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><Smartphone className="w-4 h-4 text-green-700" /></div> Negociação 100% WhatsApp</li>
                    <li className="flex items-center gap-3 text-sm font-medium text-gray-800 dark:text-gray-200"><div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><MessageCircle className="w-4 h-4 text-gray-700" /></div> SMS Inteligente com Link</li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Box 2: Gestão Features */}
              <ScrollReveal delay={2}>
                <div className="bento-card">
                  <div className="flex gap-4 items-center mb-6">
                    <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-xl">
                      <Settings className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold m-0 text-gray-900 dark:text-white">Gestão 360º</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-5">
                    <div>
                      <h5 className="font-bold text-sm text-blue-700 dark:text-blue-400">Priorização Automática</h5>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Usando palavras chaves e hashtags. Preditivo com distribuição baseada em algoritmos inteligentes.</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-blue-700 dark:text-blue-400">Dashboards em Tempo Real</h5>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Indicadores e acompanhamento de retorno das ações ativas. Monitoria completa com qualificação de atendimento.</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-blue-700 dark:text-blue-400">Automação de Fila</h5>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Ordenação por canal, prioridade. Frases prontas, agendamento de retorno e controle rigoroso de Blacklist.</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Box 3: Data & Neoway */}
              <ScrollReveal delay={3}>
                <div className="bento-card dark">
                  {/* Graph bg */}
                  <div className="absolute opacity-10 -right-10 -bottom-10 group-hover:scale-110 transition-transform duration-700">
                    <Search className="w-64 h-64 text-green-400" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex gap-4 items-center mb-6">
                      <h3 className="text-xl font-bold m-0 text-white">Plataforma Neoway</h3>
                    </div>
                    <p className="text-gray-300 text-sm mb-6">
                      Pesquisa avançada com o <strong>SEARCH</strong>. Segmentamos, filtramos milhões de empresas e indivíduos.
                    </p>

                    <ul className="space-y-3">
                      <li className="flex gap-2 text-xs text-gray-400 items-center"><Target className="w-3 h-3 text-green-400" /> Ativos e Variáveis de Inteligência</li>
                      <li className="flex gap-2 text-xs text-gray-400 items-center"><Target className="w-3 h-3 text-green-400" /> Pesquisa de Processos Judiciais</li>
                      <li className="flex gap-2 text-xs text-gray-400 items-center"><Target className="w-3 h-3 text-green-400" /> Modelagem por Cientistas de Dados</li>
                      <li className="flex gap-2 text-xs text-gray-400 items-center"><Target className="w-3 h-3 text-green-400" /> Enriquecimento (Serasa, CheckBem, etc)</li>
                    </ul>
                  </div>
                </div>
              </ScrollReveal>

              {/* Box 4: Diagrama de fluxo (Span Full) */}
              <ScrollReveal delay={4}>
                <div className="bento-card bento-card-wide">
                  <h3 className="text-2xl font-bold mb-8 text-center">Fluxo Integrado de Cobrança 100% Digital</h3>

                  <div className="flow-track">
                    <div className="flow-step">
                      <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mx-auto mb-3 shadow">
                        <Activity className="w-8 h-8 text-blue-600" />
                      </div>
                      <h5 className="font-bold text-sm">Seleção</h5>
                      <p className="text-[10px] text-gray-500 mt-2">Inteligência Artificial analisa centenas de parâmetros (CPF, gênero, SCR, dívida).</p>
                    </div>

                    <div className="flow-connector"></div>

                    <div className="flow-step">
                      <div className="flow-icon-circle">
                        <MessageCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h5 className="font-bold text-sm">Comunicação</h5>
                      <p className="text-[10px] text-gray-500 mt-2">WhatsApp e SMS como réguas principais de impacto do devedor.</p>
                    </div>

                    <div className="flow-connector"></div>

                    <div className="flow-step">
                      <div className="flow-icon-circle">
                        <Smartphone className="w-8 h-8 text-blue-600" />
                      </div>
                      <h5 className="font-bold text-sm">Navegação Grátis</h5>
                      <p className="text-[10px] text-gray-500 mt-2">Acesso 3G/4G patrocinado para não consumir o plano do usuário, facilitando acordo.</p>
                    </div>

                    <div className="flow-connector"></div>

                    <div className="flow-step">
                      <div className="flow-icon-circle">
                        <LineChart className="w-8 h-8 text-orange-600" />
                      </div>
                      <h5 className="font-bold text-sm">Fechamento Digital</h5>
                      <p className="text-[10px] text-gray-500 mt-2">Ofertas dinâmicas via URL e emissão imediata do boleto sem intervenção humana.</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>
        </section>

        {/* ══════════ DATA & INTEGRAÇÕES ══════════ */}
        <section className="section py-20 bg-dark text-white">
          <div className="container">
            <div className="split-grid">

              {/* Text Content */}
              <div>
                <ScrollReveal>
                  <span className="section-label text-orange-400 border-orange-400">Governança e Transparência</span>
                  <h2 className="section-title text-white">Relatórios, BI & <strong className="text-blue-400">Qualidade</strong></h2>
                  <p className="text-gray-400 mb-8 mt-6">
                    Mergulhe profundamente nos dados da sua carteira. Nossa Governança envolve <strong>Operações, Sistemas, Planejamento (Extração, Mailings), RH, Control Desk e MIS</strong> trabalhando em sintonia.
                  </p>
                </ScrollReveal>

                <div className="feature-list">
                  <ScrollReveal delay={1}>
                    <div className="feature-item">
                      <h4 className="font-bold text-lg">Dashboards Google Data Studio</h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">Funil de engajamento online. KPIs de cliques, metas, idade/sexo. Totalmente conectado às suas campanhas.</p>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={2}>
                    <div className="feature-item accent-blue">
                      <h4 className="font-bold text-lg">API de Integração Simples</h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">Conectamos nossa plataforma SALT via Webhooks / Web Services ao seu legado: ERP, Data Warehouse, CRM do cliente de ponta a ponta.</p>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={3}>
                    <div className="feature-item accent-purple">
                      <h4 className="font-bold text-lg">Monitoria de Qualidade</h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">Sistema de avaliação personalizado. Acompanhamento de evolução do colaborador (Team Feedback) em Real-Time.</p>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={4}>
                    <div className="feature-item accent-orange">
                      <h4 className="font-bold text-lg">Treinamentos Rígidos</h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">Campanhas e dinâmicas motivacionais. Constante monitoria e avaliação (Individual/Equipe) para sustentar nossos valores.</p>
                    </div>
                  </ScrollReveal>
                </div>
              </div>

              {/* Illustration / Stats Mockups */}
              <div className="stats-grid">
                <ScrollReveal delay={3}>
                  <div className="stat-card">
                    <div className="flex justify-between items-center mb-6">
                      <h5 className="font-bold text-sm">Engajamento Hoje</h5>
                      <LineChart className="w-5 h-5 text-gray-500" />
                    </div>
                    <div className="flex gap-2 items-end h-24 mb-4">
                      <div className="bg-blue-500 w-1/5 rounded-t-sm h-1/3"></div>
                      <div className="bg-blue-500 w-1/5 rounded-t-sm h-1/2"></div>
                      <div className="bg-blue-500 w-1/5 rounded-t-sm h-3/4"></div>
                      <div className="bg-blue-500 w-1/5 rounded-t-sm h-full"></div>
                      <div className="bg-green-500 w-1/5 rounded-t-sm h-5/6"></div>
                    </div>
                    <p className="text-green-400 text-2xl font-bold font-mono">313 <span className="text-xs text-gray-500 font-sans">Validados</span></p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={5}>
                  <div className="stat-card">
                    <div className="flex justify-between items-center mb-6">
                      <h5 className="font-bold text-sm">Boletos Emitidos</h5>
                      <Award className="w-5 h-5 text-gray-500" />
                    </div>
                    <div className="relative w-24 h-24 mx-auto mb-4">
                      <svg viewBox="0 0 36 36" className="w-full h-full stroke-current  text-gray-700">
                        <path className="stroke-current" fill="none" strokeWidth="3" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="stroke-current text-green-500 drop-shadow-lg" strokeDasharray="80, 100" fill="none" strokeWidth="4" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center font-bold text-lg font-mono">80%</div>
                    </div>
                    <p className="text-orange-400 text-2xl font-bold font-mono text-center">84 <span className="text-xs text-gray-500 font-sans">Emitidos</span></p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ CARTÃO ASSERTIVA (NOVIDADE) ══════════ */}
        <section className="section bg-light border-y border-gray-200 dark:border-gray-800" style={{ background: 'linear-gradient(to bottom, var(--bg-tertiary), var(--bg-primary))' }}>
          <div className="container">
            <div className="card-showcase pt-12">
              {/* Decal */}
              <div className="absolute -right-20 -top-20 opacity-10 pointer-events-none">
                <CreditCard className="w-96 h-96 text-blue-500" />
              </div>

              <div className="card-text">
                <ScrollReveal>
                  <span className="card-badge">Novidade Exclusiva</span>
                  <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">Cartão de Crédito <span className="text-green-600">Assertiva</span></h2>

                  <ul className="space-y-4 mb-8">
                    <li className="flex items-center gap-3 text-lg text-gray-700 dark:text-gray-300"><div className="w-2 h-2 rounded-full bg-green-500"></div> Renegociação de 1 a 12 parcelas.</li>
                    <li className="flex items-center gap-3 text-lg text-gray-700 dark:text-gray-300"><div className="w-2 h-2 rounded-full bg-green-500"></div> D+1 Dinheiro na conta.</li>
                    <li className="flex items-start gap-3 text-lg text-gray-700 dark:text-gray-300"><div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div> <div><strong>Sem Onerar:</strong> Na plataforma SALT, quem paga a taxa é o seu cliente. As opções de pagamento já incluem as taxas sem onerar seu recebimento.</div></li>
                  </ul>

                  <button className="btn btn-primary btn-lg shadow-xl shadow-blue-500/30">Saiba mais sobre as taxas</button>
                </ScrollReveal>
              </div>

              <div className="card-visual">
                <ScrollReveal delay={2}>
                  {/* Card Mockup Graphic */}
                  <div className="credit-card-mockup">
                    <div className="flex justify-between items-start">
                      <span className="text-white font-bold text-xl tracking-widest italic opacity-90 drop-shadow-md">Assertiva</span>
                      <Activity className="w-8 h-8 text-white opacity-80" />
                    </div>
                    <div>
                      <div className="text-white/60 font-mono text-xs mb-1">0000 0000 0000 0000</div>
                      <div className="flex justify-between text-white/90 text-sm font-semibold uppercase tracking-wider">
                        <span>Corporate</span>
                        <span>Ouro</span>
                      </div>
                    </div>
                  </div>

                  {/* Shadow back card */}
                  <div className="absolute w-full max-w-md mx-auto aspect-[1.58] bg-gradient-to-tr from-orange-600 to-orange-400 rounded-2xl shadow-xl p-6 top-10 left-10 md:left-20 -z-10 transform rotate-6 opacity-80 blur-[1px]"></div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ COMO FUNCIONA (REGRA BASICA 3 PASSOS) ══════════ */}
        <section className="section steps">
          <div className="container">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="section-label mx-auto">Metodologia</span>
                <h2 className="section-title">
                  Processo <strong>simples e eficaz</strong> em 3 passos
                </h2>
              </div>
            </ScrollReveal>

            <div className="steps-track">
              <ScrollReveal delay={1}>
                <div className="step-item">
                  <div className="step-marker">1</div>
                  <div className="step-content">
                    <h3>Sua Necessidade</h3>
                    <p>Avaliamos profundamente a estrutura e o perfil da dívida da sua carteira de inadimplentes com análise Neoway.</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={2}>
                <div className="step-item">
                  <div className="step-marker">2</div>
                  <div className="step-content">
                    <h3>Acelerador SALT</h3>
                    <p>Seus clientes entram em nossa esteira de contato via SMS, Web, Chat e Voz 24h por dia para rápida conversão.</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={3}>
                <div className="step-item">
                  <div className="step-marker">3</div>
                  <div className="step-content">
                    <h3>Monitoria & Retorno</h3>
                    <p>Acompanhe todos os KPIs no Data Studio. Devedor paga diretamente, taxas calculadas automaticamente e repassadas sem ônus oculto.</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ CONTATO ══════════ */}
        <section id="contato" className="section bg-light dark:bg-dark-accent">
          <div className="container">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="section-label mx-auto">Contato</span>
                <h2 className="section-title">
                  Entre em <strong>contato</strong>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-4">
                  Estamos esperando para te ajudar. Descubra como a Assertiva RC fará o seu crédito render mais.
                </p>
              </div>
            </ScrollReveal>

            <div className="contact-grid">
              <ScrollReveal>
                <div className="contact-info space-y-8">

                  <div className="contact-item">
                    <div className="contact-icon">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Telefone</h4>
                      <p className="text-gray-600 dark:text-gray-400">(27) 2142 1092</p>
                      <p className="text-gray-600 dark:text-gray-400">(27) 2142 1107</p>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">WhatsApp Oficial</h4>
                      <a
                        href="https://wa.me/5527981282337"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 hover:underline transition-colors"
                      >
                        (27) 98128-2337
                      </a>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon">
                      <Target className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Instagram</h4>
                      <a
                        href="https://www.instagram.com/assertiva_recuperacaodecredito/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600 hover:text-purple-700 hover:underline transition-colors"
                      >
                        @assertiva_recuperacaodecredito
                      </a>
                    </div>
                  </div>

                  <div className="contact-item">
                    <div className="contact-icon">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Localização</h4>
                      <p className="text-gray-600 dark:text-gray-400">Espírito Santo, Brasil</p>
                    </div>
                  </div>

                </div>
              </ScrollReveal>

              <ScrollReveal delay={1}>
                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 gap-6">
                    <div className="form-group">
                      <label htmlFor="name" className="text-sm font-bold text-gray-700 dark:text-gray-300">Seu Nome / Razão Social</label>
                      <input type="text" id="name" placeholder="Como devemos chamá-lo" className="form-input" />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="text-sm font-bold text-gray-700 dark:text-gray-300">E-mail Corporativo</label>
                      <input type="email" id="email" placeholder="contato@empresa.com" className="form-input" />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone" className="text-sm font-bold text-gray-700 dark:text-gray-300">Telefone / WhatsApp</label>
                      <input type="tel" id="phone" placeholder="(XX) 99999-9999" className="form-input" />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message" className="text-sm font-bold text-gray-700 dark:text-gray-300">Mensagem Curta</label>
                      <textarea id="message" rows={4} placeholder="Como a Assertiva pode auxiliar a sua carteira?" className="form-input" style={{ resize: 'none' }} />
                    </div>

                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl w-full transition-colors shadow-lg shadow-blue-500/20 mt-2">
                      Solicitar Contato
                    </button>
                  </div>
                </form>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ FOOTER ══════════ */}
        <footer className="footer border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-dark">
          <div className="container py-12">
            <div className="footer-grid grid md:grid-cols-3 gap-12">

              <div className="footer-brand">
                <div className="text-2xl font-bold flex items-center gap-2 mb-6">
                  <Activity className="text-green-500 w-8 h-8" />
                  <span className="text-blue-800 dark:text-white">Assertiva</span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  Especialista em Cobrança Humanizada. Integrando pessoas e
                  soluções digitais em um modelo único 24/7.
                </p>
                <div className="footer-social flex gap-4">
                  <a
                    href="https://www.instagram.com/assertiva_recuperacaodecredito/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white transition-colors"
                  >
                    <Target className="w-5 h-5" />
                  </a>
                  <a
                    href="https://wa.me/5527981282337"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition-colors"
                  >
                    <Smartphone className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Site</h4>
                <div className="footer-links flex flex-col gap-3">
                  <a href="#inicio" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Início</a>
                  <a href="#segmentos" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Áreas de Atuação</a>
                  <a href="#solucoes" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Serviços e Soluções</a>
                  <a href="#digital" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Tecnologia SALT</a>
                  <a href="#contato" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">Fale Conosco</a>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">Atendimento</h4>
                <div className="footer-links flex flex-col gap-3">
                  <a href="tel:+552721421092" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors flex items-center gap-2"><PhoneCall className="w-4 h-4" /> (27) 2142 1092</a>
                  <a href="https://wa.me/5527981282337" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-green-600 dark:text-gray-400 transition-colors flex items-center gap-2"><Smartphone className="w-4 h-4" /> Chat WhatsApp</a>
                  <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2 text-sm mt-4"><MapPin className="w-4 h-4" /> Espírito Santo, BR</span>
                </div>
              </div>

            </div>

            <div className="footer-bottom mt-16 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
              <span>
                © {new Date().getFullYear()} Assertiva Multicanalidade - RC. Todos os direitos reservados.
              </span>
              <span>
                Desenvolvido por{' '}
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-800 dark:text-gray-300 hover:underline font-bold">
                  DNS Consulting
                </a>
              </span>
            </div>
          </div>
        </footer>
        <WhatsAppButton />
      </main>
    </>
  );
}
