import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Handshake,
  Shield,
  Zap,
  Globe,
  Users,
  Wallet,
  Star,
  Check,
  ChevronDown,
  Menu,
  X,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Search,
  Rocket,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

/* ─── hooks ─── */
function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.unobserve(el)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, visible]
}

function useCounter(end, duration = 2000, suffix = '', active = false) {
  const [count, setCount] = useState(0)
  const parsed = parseFloat(String(end).replace(/[^0-9.]/g, ''))
  const isDecimal = String(end).includes('.')
  const prefix = String(end).match(/^[^0-9]*/)?.[0] || ''
  const sfx = suffix || String(end).match(/[^0-9.]*$/)?.[0] || ''

  useEffect(() => {
    if (!active) return
    setCount(0)
    const steps = 60
    const increment = parsed / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= parsed) {
        setCount(parsed)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [active, parsed, duration])

  const display = isDecimal
    ? count.toFixed(1)
    : Math.floor(count).toLocaleString('ru-RU')

  return `${prefix}${display}${sfx}`
}

/* ─── data ─── */
const NAV_LINKS = [
  { label: 'Преимущества', href: '#features' },
  { label: 'Как работает', href: '#how' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Тарифы', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

const FEATURES = [
  {
    icon: Shield,
    title: 'Безопасные сделки',
    desc: 'Эскроу-счёт и защита платежей. Деньги переводятся только после принятия работы.',
  },
  {
    icon: Zap,
    title: 'Быстрый подбор',
    desc: 'Умный алгоритм находит идеального исполнителя за минуты, а не недели.',
  },
  {
    icon: Globe,
    title: 'Вся Казахстан',
    desc: 'Фрилансеры из Алматы, Астаны, Шымкента и всех регионов — в одном месте.',
  },
  {
    icon: Wallet,
    title: 'Оплата в ₸',
    desc: 'Тенге, Kaspi, карты местных банков. Никаких сложных конвертаций.',
  },
  {
    icon: Users,
    title: 'Проверенные профили',
    desc: 'KYC-верификация, портфолио и рейтинги от реальных заказчиков.',
  },
  {
    icon: Handshake,
    title: 'Поддержка 24/7',
    desc: 'Команда на казахском и русском. Решаем споры за вас.',
  },
]

const STATS = [
  { value: '12', suffix: 'K+', label: 'Фрилансеров' },
  { value: '8500', suffix: '+', label: 'Завершённых проектов' },
  { value: '98', suffix: '%', label: 'Довольных клиентов' },
  { value: '2.4', suffix: 'M ₸', label: 'Выплачено за месяц' },
]

const STEPS = [
  {
    icon: Search,
    title: 'Создайте заказ',
    desc: 'Опишите задачу, бюджет и сроки. ИИ поможет сформулировать ТЗ.',
  },
  {
    icon: Users,
    title: 'Выберите исполнителя',
    desc: 'Получите отклики, сравните портфолио и выберите лучшего кандидата.',
  },
  {
    icon: Rocket,
    title: 'Получите результат',
    desc: 'Работайте в чате, принимайте этапы и оплачивайте через эскроу.',
  },
]

const TESTIMONIALS = [
  {
    initials: 'АК',
    color: 'from-teal-400 to-cyan-500',
    name: 'Айгуль Касымова',
    role: 'CEO, Digital Nomad KZ',
    text: 'Qolda сократила время поиска дизайнера с двух недель до двух дней. Эскроу — must have для B2B.',
    rating: 5,
  },
  {
    initials: 'ДН',
    color: 'from-amber-400 to-orange-500',
    name: 'Данияр Нурланов',
    role: 'Full-stack разработчик',
    text: 'За полгода на платформе закрыл 14 проектов. Выплаты на Kaspi — без задержек и комиссий-сюрпризов.',
    rating: 5,
  },
  {
    initials: 'МС',
    color: 'from-violet-400 to-purple-500',
    name: 'Мадина Сейтова',
    role: 'Маркетолог, фриланс',
    text: 'Наконец биржа, где понимают местный рынок. Заказчики серьёзные, брифы чёткие.',
    rating: 5,
  },
]

const PLANS = {
  monthly: [
    {
      name: 'Базовый',
      price: '0',
      period: '₸/мес',
      desc: 'Для старта и первых заказов',
      features: ['3 активных проекта', 'Базовый поиск', 'Чат с исполнителем', 'Комиссия 12%'],
      cta: 'Начать бесплатно',
      popular: false,
    },
    {
      name: 'Про',
      price: '4 990',
      period: '₸/мес',
      desc: 'Для активных фрилансеров и SMB',
      features: [
        'Безлимит проектов',
        'Приоритет в выдаче',
        'Аналитика и отчёты',
        'Комиссия 7%',
        'Бейдж «Про»',
        'Приоритетная поддержка',
      ],
      cta: 'Выбрать Про',
      popular: true,
    },
    {
      name: 'Энтерпрайз',
      price: '29 990',
      period: '₸/мес',
      desc: 'Для агентств и крупного бизнеса',
      features: [
        'Всё из Про',
        'Выделенный менеджер',
        'API интеграции',
        'Комиссия 4%',
        'SLA 99.9%',
        'Корпоративные договоры',
      ],
      cta: 'Связаться с нами',
      popular: false,
    },
  ],
  yearly: [
    {
      name: 'Базовый',
      price: '0',
      period: '₸/год',
      desc: 'Для старта и первых заказов',
      features: ['3 активных проекта', 'Базовый поиск', 'Чат с исполнителем', 'Комиссия 12%'],
      cta: 'Начать бесплатно',
      popular: false,
    },
    {
      name: 'Про',
      price: '3 990',
      period: '₸/мес',
      desc: 'Для активных фрилансеров и SMB',
      features: [
        'Безлимит проектов',
        'Приоритет в выдаче',
        'Аналитика и отчёты',
        'Комиссия 7%',
        'Бейдж «Про»',
        'Приоритетная поддержка',
      ],
      cta: 'Выбрать Про',
      popular: true,
    },
    {
      name: 'Энтерпрайз',
      price: '23 990',
      period: '₸/мес',
      desc: 'Для агентств и крупного бизнеса',
      features: [
        'Всё из Про',
        'Выделенный менеджер',
        'API интеграции',
        'Комиссия 4%',
        'SLA 99.9%',
        'Корпоративные договоры',
      ],
      cta: 'Связаться с нами',
      popular: false,
    },
  ],
}

const FAQ_ITEMS = [
  {
    q: 'Как работает эскроу на Qolda?',
    a: 'Средства резервируются на защищённом счёте при старте проекта. Исполнитель получает оплату только после вашего подтверждения или автоматически по истечении срока приёмки.',
  },
  {
    q: 'Какие способы оплаты поддерживаются?',
    a: 'Банковские карты Visa/Mastercard, Kaspi Pay, переводы в тенге. Вывод на карты казахстанских банков без скрытых комиссий.',
  },
  {
    q: 'Сколько стоит размещение заказа?',
    a: 'Размещение заказа бесплатно на всех тарифах. Комиссия взимается только с успешно завершённых сделок.',
  },
  {
    q: 'Как проходит верификация фрилансеров?',
    a: 'Проверка документов (ИИН/удостоверение), подтверждение телефона и при желании — видео-интервью для статуса «Проверенный».',
  },
  {
    q: 'Можно ли работать с заказчиками из других стран?',
    a: 'Да, но основной фокус — рынок Казахстана. Международные платежи доступны на тарифе Энтерпрайз.',
  },
  {
    q: 'Что делать при споре?',
    a: 'Откройте арбитраж в личном кабинете. Модератор рассмотрит переписку и материалы в течение 48 часов.',
  },
]

const FOOTER_LINKS = {
  Платформа: ['О нас', 'Как это работает', 'Тарифы', 'Блог'],
  'Для фрилансеров': ['Найти заказы', 'Создать профиль', 'Обучение', 'Сообщество'],
  'Для бизнеса': ['Разместить заказ', 'Корпоративный аккаунт', 'API', 'Партнёрам'],
  Поддержка: ['Центр помощи', 'Контакты', 'Правила', 'Конфиденциальность'],
}

/* ─── sub-components ─── */
function RevealSection({ children, className = '', delay = 0, id, as: Tag = 'section' }) {
  const [ref, visible] = useScrollReveal()
  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  )
}

function StatItem({ value, suffix, label, active }) {
  const display = useCounter(value, 2000, suffix, active)
  return (
    <div className="text-center px-4">
      <div
        className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-2"
        style={{
          background: 'linear-gradient(135deg, #34d399 0%, #22d3ee 50%, #fbbf24 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {display}
      </div>
      <p className="text-zinc-400 text-sm sm:text-base font-medium">{label}</p>
    </div>
  )
}

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div
      className="rounded-2xl border overflow-hidden transition-all duration-300"
      style={{
        background: 'rgba(255,255,255,0.03)',
        borderColor: isOpen ? 'rgba(52,211,153,0.35)' : 'rgba(255,255,255,0.1)',
        boxShadow: isOpen ? '0 0 30px rgba(16,185,129,0.12)' : 'none',
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left min-h-[44px]"
      >
        <span className="font-semibold text-zinc-100 text-sm sm:text-base pr-2">{item.q}</span>
        <ChevronDown
          className="w-5 h-5 shrink-0 text-emerald-400 transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: isOpen ? '300px' : '0', opacity: isOpen ? 1 : 0 }}
      >
        <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-zinc-400 text-sm sm:text-base leading-relaxed">
          {item.a}
        </p>
      </div>
    </div>
  )
}

/* ─── main component ─── */
export default function QoldaLanding() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [yearly, setYearly] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [email, setEmail] = useState('')
  const [statsRef, statsVisible] = useScrollReveal(0.2)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const plans = yearly ? PLANS.yearly : PLANS.monthly

  const toggleFaq = useCallback((i) => {
    setOpenFaq((prev) => (prev === i ? -1 : i))
  }, [])

  return (
    <div
      className="min-h-screen relative"
      style={{
        '--bg-primary': '#08080f',
        '--accent-from': '#10b981',
        '--accent-to': '#06b6d4',
        '--card-bg': 'rgba(255,255,255,0.04)',
        '--border': 'rgba(255,255,255,0.12)',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(24px, -32px) scale(1.05); }
          66% { transform: translate(-16px, 16px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-40px, 24px) rotate(8deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.08); }
        }
        @keyframes grid-move {
          0% { transform: translateY(0); }
          100% { transform: translateY(60px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes drawer-in {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .hero-fade-1 { animation: fadeInUp 0.8s ease 0.1s both; }
        .hero-fade-2 { animation: fadeInUp 0.8s ease 0.25s both; }
        .hero-fade-3 { animation: fadeInUp 0.8s ease 0.4s both; }
        .hero-fade-4 { animation: fadeInUp 0.8s ease 0.55s both; }
        .blob-1 { animation: float 14s ease-in-out infinite; }
        .blob-2 { animation: float2 18s ease-in-out infinite; }
        .blob-3 { animation: pulse-glow 8s ease-in-out infinite; }
        .btn-glow:hover {
          transform: scale(1.05);
          box-shadow: 0 0 40px rgba(16,185,129,0.45), 0 0 80px rgba(6,182,212,0.2);
        }
        .card-hover:hover {
          transform: scale(1.03) translateY(-4px);
          border-color: rgba(52,211,153,0.4) !important;
          box-shadow: 0 20px 60px rgba(16,185,129,0.15), 0 0 0 1px rgba(52,211,153,0.2);
        }
        .pricing-popular:hover {
          transform: scale(1.05) translateY(-6px);
        }
        .drawer-enter { animation: drawer-in 0.35s ease forwards; }
        .stagger-0 { transition-delay: 0ms; }
        .stagger-1 { transition-delay: 100ms; }
        .stagger-2 { transition-delay: 200ms; }
        .stagger-3 { transition-delay: 300ms; }
        .stagger-4 { transition-delay: 400ms; }
        .stagger-5 { transition-delay: 500ms; }
      `}</style>

      {/* ── NAVBAR ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(8,8,15,0.75)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                boxShadow: '0 0 24px rgba(16,185,129,0.35)',
              }}
            >
              <Handshake className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl sm:text-2xl font-black tracking-tight">
              <span
                style={{
                  background: 'linear-gradient(135deg, #34d399, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Qolda
              </span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <a
              href="#cta"
              className="btn-glow inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl text-sm font-bold text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #10b981, #06b6d4)',
              }}
            >
              Начать бесплатно
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl border text-zinc-300"
            style={{ borderColor: 'var(--border)', background: 'var(--card-bg)' }}
            onClick={() => setMenuOpen(true)}
            aria-label="Меню"
          >
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </header>

      {/* mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div
            className="drawer-enter absolute right-0 top-0 bottom-0 w-[min(320px,85vw)] p-6 flex flex-col"
            style={{
              background: 'rgba(12,12,20,0.95)',
              backdropFilter: 'blur(24px)',
              borderLeft: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-black text-emerald-400">Qolda</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-11 h-11 flex items-center justify-center rounded-xl border"
                style={{ borderColor: 'var(--border)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-2 flex-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 px-4 rounded-xl text-zinc-300 hover:text-white hover:bg-white/5 font-medium transition-colors min-h-[44px] flex items-center"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#cta"
              onClick={() => setMenuOpen(false)}
              className="btn-glow mt-4 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white min-h-[44px]"
              style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}
            >
              Начать бесплатно
            </a>
          </div>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* grid */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
            animation: 'grid-move 20s linear infinite',
          }}
        />

        {/* blobs */}
        <div
          className="blob-1 absolute w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none -top-32 -left-32"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.35) 0%, transparent 70%)' }}
        />
        <div
          className="blob-2 absolute w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none top-1/3 -right-20"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)' }}
        />
        <div
          className="blob-3 absolute w-[300px] h-[300px] rounded-full blur-[80px] pointer-events-none bottom-20 left-1/3"
          style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.2) 0%, transparent 70%)' }}
        />

        {/* particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-emerald-400/40 pointer-events-none"
            style={{
              left: `${8 + i * 7.5}%`,
              top: `${15 + (i % 5) * 14}%`,
              animation: `pulse-glow ${3 + (i % 4)}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 sm:py-24">
          <div
            className="hero-fade-1 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-emerald-300 mb-6 sm:mb-8 border"
            style={{
              background: 'rgba(16,185,129,0.1)',
              borderColor: 'rgba(52,211,153,0.3)',
            }}
          >
            <Sparkles className="w-4 h-4" />
            Фриланс-биржа №1 в Казахстане
          </div>

          <h1 className="hero-fade-2 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] mb-6 sm:mb-8 max-w-5xl mx-auto">
            <span className="text-white">Найди </span>
            <span
              style={{
                background: 'linear-gradient(135deg, #34d399 0%, #22d3ee 40%, #fbbf24 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundSize: '200% auto',
                animation: 'shimmer 6s linear infinite',
              }}
            >
              идеального
            </span>
            <br />
            <span className="text-white">фрилансера за минуты</span>
          </h1>

          <p className="hero-fade-3 text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed px-2">
            Qolda объединяет таланты и бизнес по всему Казахстану. Безопасные сделки в тенге,
            проверенные исполнители и умный подбор — всё в одной платформе.
          </p>

          <div className="hero-fade-4 flex flex-col sm:flex-row items-center justify-center gap-4 px-2">
            <a
              href="#cta"
              className="btn-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 min-h-[44px] rounded-2xl text-base font-bold text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                boxShadow: '0 0 40px rgba(16,185,129,0.3)',
              }}
            >
              Разместить заказ
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#how"
              className="btn-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 min-h-[44px] rounded-2xl text-base font-bold text-zinc-200 border transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.03)',
                borderColor: 'rgba(255,255,255,0.15)',
              }}
            >
              Стать фрилансером
            </a>
          </div>

          <div className="hero-fade-4 mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-zinc-500 text-sm">
            {['Kaspi Pay', 'Эскроу', 'KYC', '24/7'].map((badge) => (
              <span key={badge} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <RevealSection id="features" className="py-20 sm:py-28 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 sm:mb-20">
            <p className="text-emerald-400 font-semibold text-sm uppercase tracking-widest mb-3">
              Преимущества
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
              Почему выбирают{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #34d399, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Qolda
              </span>
            </h2>
            <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
              Создано для казахстанского рынка — с учётом местных платежей, языков и реалий бизнеса.
            </p>
          </div>

          <FeaturesGrid />
        </div>
      </RevealSection>

      {/* ── STATS ── */}
      <section ref={statsRef} className="py-16 sm:py-20 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, #10b981, #06b6d4, #fbbf24, transparent)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 py-8 sm:py-12">
            {STATS.map((stat, i) => (
              <StatItem
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                active={statsVisible}
              />
            ))}
          </div>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, #fbbf24, #06b6d4, #10b981, transparent)',
          }}
        />
      </section>

      {/* ── HOW IT WORKS ── */}
      <RevealSection id="how" className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 sm:mb-20">
            <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
              Как это работает
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Три шага до результата
            </h2>
          </div>

          <div className="relative flex flex-col lg:flex-row items-stretch gap-8 lg:gap-4">
            {/* connector desktop */}
            <div
              className="hidden lg:block absolute top-[72px] left-[16.66%] right-[16.66%] h-0.5 z-0"
              style={{
                background: 'linear-gradient(90deg, #10b981, #06b6d4, #fbbf24)',
                opacity: 0.4,
              }}
            />

            {STEPS.map((step, i) => (
              <div key={step.title} className="flex-1 relative z-10 flex flex-col items-center text-center px-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-lg font-black text-white"
                  style={{
                    background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                    boxShadow: '0 8px 32px rgba(16,185,129,0.35)',
                  }}
                >
                  {i + 1}
                </div>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 border"
                  style={{
                    background: 'var(--card-bg)',
                    borderColor: 'var(--border)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <step.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ── TESTIMONIALS ── */}
      <RevealSection id="testimonials" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
              Истории успеха
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">Тысячи проектов уже завершены на Qolda</p>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-3 lg:overflow-visible">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="card-hover snap-center shrink-0 w-[min(340px,85vw)] lg:w-auto rounded-2xl p-6 sm:p-8 border transition-all duration-300"
                style={{
                  background: 'var(--card-bg)',
                  borderColor: 'var(--border)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br ${t.color}`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-zinc-500 text-xs sm:text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ── PRICING ── */}
      <RevealSection id="pricing" className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">Тарифы</h2>
            <p className="text-zinc-400 text-sm sm:text-base mb-8">Прозрачные цены без скрытых платежей</p>

            <div
              className="inline-flex items-center gap-3 p-1.5 rounded-2xl border"
              style={{ background: 'var(--card-bg)', borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={`px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-300 ${
                  !yearly ? 'text-white' : 'text-zinc-500'
                }`}
                style={
                  !yearly
                    ? { background: 'linear-gradient(135deg, #10b981, #06b6d4)' }
                    : {}
                }
              >
                Месяц
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                className={`px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  yearly ? 'text-white' : 'text-zinc-500'
                }`}
                style={
                  yearly
                    ? { background: 'linear-gradient(135deg, #10b981, #06b6d4)' }
                    : {}
                }
              >
                Год
                <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-bold">
                  −20%
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
                  plan.popular ? 'pricing-popular md:-mt-4 md:mb-4' : 'card-hover'
                }`}
                style={{
                  background: plan.popular
                    ? 'linear-gradient(160deg, rgba(16,185,129,0.12) 0%, rgba(6,182,212,0.08) 100%)'
                    : 'var(--card-bg)',
                  borderColor: plan.popular ? 'rgba(52,211,153,0.45)' : 'var(--border)',
                  backdropFilter: 'blur(16px)',
                  boxShadow: plan.popular ? '0 0 60px rgba(16,185,129,0.2)' : 'none',
                }}
              >
                {plan.popular && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}
                  >
                    Популярный
                  </span>
                )}
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-zinc-500 text-sm mb-6">{plan.desc}</p>
                <div className="mb-6">
                  <span className="text-4xl sm:text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-zinc-500 text-sm ml-1">{plan.period}</span>
                  {yearly && plan.popular && (
                    <p className="text-emerald-400 text-xs mt-1 font-medium">Экономия 20% при оплате за год</p>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`btn-glow w-full py-4 min-h-[44px] rounded-xl font-bold text-sm transition-all duration-300 ${
                    plan.popular ? 'text-white' : 'text-zinc-200 border'
                  }`}
                  style={
                    plan.popular
                      ? { background: 'linear-gradient(135deg, #10b981, #06b6d4)' }
                      : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)' }
                  }
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ── FAQ ── */}
      <RevealSection id="faq" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
              Частые вопросы
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl mx-auto lg:max-w-none">
            {FAQ_ITEMS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                isOpen={openFaq === i}
                onToggle={() => toggleFaq(i)}
              />
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ── CTA BANNER ── */}
      <RevealSection id="cta" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div
          className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 border"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(6,182,212,0.15) 50%, rgba(251,191,36,0.08) 100%)',
            borderColor: 'rgba(52,211,153,0.25)',
          }}
        >
          <div
            className="blob-3 absolute -left-20 -top-20 w-64 h-64 rounded-full blur-[80px] pointer-events-none"
            style={{ background: 'rgba(16,185,129,0.3)' }}
          />
          <div
            className="blob-1 absolute -right-16 -bottom-16 w-56 h-56 rounded-full blur-[70px] pointer-events-none"
            style={{ background: 'rgba(6,182,212,0.25)' }}
          />

          <div className="relative z-10 text-center">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white mb-4 max-w-2xl mx-auto leading-tight">
              Начните свой первый проект на Qolda сегодня
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mb-8 max-w-lg mx-auto">
              Присоединяйтесь к 12 000+ фрилансеров. Бесплатная регистрация за 2 минуты.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => {
                e.preventDefault()
                setEmail('')
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.kz"
                required
                className="flex-1 px-5 py-4 min-h-[44px] rounded-xl bg-black/30 border text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-400/50 transition-colors"
                style={{ borderColor: 'rgba(255,255,255,0.15)' }}
              />
              <button
                type="submit"
                className="btn-glow px-8 py-4 min-h-[44px] rounded-xl font-bold text-white text-sm whitespace-nowrap transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}
              >
                Подписаться
              </button>
            </form>
          </div>
        </div>
      </RevealSection>

      {/* ── FOOTER ── */}
      <footer className="border-t pt-16 pb-8" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-12">
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}
                >
                  <Handshake className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-black text-white">Qolda</span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                Фриланс-биржа для Казахстана. Соединяем таланты с возможностями — безопасно и
                удобно.
              </p>
              <div className="flex gap-3 mt-6">
                {[
                  { Icon: Github, label: 'GitHub' },
                  { Icon: Twitter, label: 'Twitter' },
                  { Icon: Linkedin, label: 'LinkedIn' },
                  { Icon: Instagram, label: 'Instagram' },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center border text-zinc-400 hover:text-emerald-400 hover:border-emerald-400/30 transition-all duration-300"
                    style={{ borderColor: 'var(--border)', background: 'var(--card-bg)' }}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-white text-sm mb-4">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-600 text-xs sm:text-sm"
            style={{ borderColor: 'var(--border)' }}
          >
            <p>© {new Date().getFullYear()} Qolda. Все права защищены.</p>
            <p>Сделано с ❤️ в Казахстане</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* Features grid with staggered reveal */
function FeaturesGrid() {
  const [ref, visible] = useScrollReveal(0.08)

  return (
    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {FEATURES.map((feature, i) => {
        const Icon = feature.icon
        return (
          <div
            key={feature.title}
            className={`card-hover rounded-2xl p-6 sm:p-8 border transition-all duration-500 stagger-${i}`}
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--border)',
              backdropFilter: 'blur(16px)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(32px)',
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{
                background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.15))',
                border: '1px solid rgba(52,211,153,0.2)',
              }}
            >
              <Icon className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
          </div>
        )
      })}
    </div>
  )
}
