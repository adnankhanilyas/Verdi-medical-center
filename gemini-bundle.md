# Altheqa Medical Center — pitch website (source bundle)

Single-page marketing site for a luxury medical aesthetic clinic in Al Wakrah, Doha.
Stack: Next.js 16 (App Router), React, Tailwind CSS v4, Framer Motion, Lucide icons.
Bilingual EN/AR with RTL support. Conversion via WhatsApp. The entire UI lives in app/page.tsx.

---
## app/page.tsx
```tsx
'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import {
  motion, AnimatePresence,
  useMotionValue, useSpring, useTransform,
  useScroll, useReducedMotion, useInView, animate,
} from 'framer-motion'
import { Phone, MessageCircle, Star, MapPin, Clock, X, Play, ChevronRight } from 'lucide-react'

const WA_URL =
  'https://wa.me/97444459000?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Altheqa%20Medical%20Center.'

// ─── SERVICE SVG ICONS ────────────────────────────────────────────────────────
const DermIcon = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden>
    <ellipse cx="26" cy="20" rx="11" ry="14" stroke="#5B7A6B" strokeWidth="1.5" />
    <path d="M20 26 Q26 31 32 26" stroke="#5B7A6B" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <line x1="10" y1="40" x2="42" y2="40" stroke="#B0894F" strokeWidth="1"   strokeLinecap="round" opacity=".7" />
    <line x1="7"  y1="45" x2="45" y2="45" stroke="#B0894F" strokeWidth="1"   strokeLinecap="round" opacity=".4" />
  </svg>
)
const InjectIcon = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden>
    <path d="M22 8 L30 8 L30 10 L28 10 L27 34 Q27 38 26 40 Q25 38 25 34 L24 10 L22 10 Z"
      stroke="#5B7A6B" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    <rect x="22" y="5" width="8" height="4" rx="1" stroke="#5B7A6B" strokeWidth="1.5" fill="none" />
    <path d="M26 40 Q23 44 26 47 Q29 44 26 40 Z" stroke="#B0894F" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
    <line x1="24.5" y1="22" x2="27.5" y2="22" stroke="#5B7A6B" strokeWidth="1" strokeLinecap="round" opacity=".5" />
  </svg>
)
const LaserIcon = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden>
    <circle cx="26" cy="26" r="4" stroke="#5B7A6B" strokeWidth="1.5" />
    <line x1="26" y1="4"  x2="26" y2="16" stroke="#5B7A6B" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="26" y1="36" x2="26" y2="48" stroke="#5B7A6B" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="4"  y1="26" x2="16" y2="26" stroke="#5B7A6B" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="36" y1="26" x2="48" y2="26" stroke="#5B7A6B" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="11" y1="11" x2="18" y2="18" stroke="#B0894F" strokeWidth="1" strokeLinecap="round" opacity=".7" />
    <line x1="41" y1="11" x2="34" y2="18" stroke="#B0894F" strokeWidth="1" strokeLinecap="round" opacity=".7" />
    <line x1="11" y1="41" x2="18" y2="34" stroke="#B0894F" strokeWidth="1" strokeLinecap="round" opacity=".7" />
    <line x1="41" y1="41" x2="34" y2="34" stroke="#B0894F" strokeWidth="1" strokeLinecap="round" opacity=".7" />
  </svg>
)
const SERVICE_ICONS = [DermIcon, InjectIcon, LaserIcon]

// ─── BILINGUAL CONTENT ────────────────────────────────────────────────────────
const content = {
  en: {
    dir: 'ltr' as const,
    nav: { services: 'Services', results: 'Results', doctors: 'Doctors', contact: 'Contact', book: 'Book Now', toggle: 'العربية' },
    hero: {
      eyebrow: 'Altheqa Medical Center · Al Wakrah, Doha',
      headline: 'Where trust\nbecomes beauty.',
      sub: 'Aesthetic dermatology, advanced injectables, and transformative laser treatments — delivered by specialists you can trust.',
      cta: 'Book on WhatsApp', phone: '4445 9000', reviews: '123 verified reviews', rating: '4.7',
    },
    stats: [
      { value: 12,  suffix: '+',  decimals: 0, label: 'Years in Doha' },
      { value: 15,  suffix: 'k+', decimals: 0, label: 'Clients Served' },
      { value: 7,   suffix: '',   decimals: 0, label: 'Specialties' },
      { value: 4.7, suffix: '★',  decimals: 1, label: 'Google Rating' },
    ],
    services: {
      eyebrow: 'Our Services', headline: 'Treatments that\ndefine you.', watch: 'Watch procedure',
      items: [
        { title: 'Dermatology & Skin', desc: 'Medical-grade skin analysis and targeted treatment. Acne management, pigmentation correction, and professional resurfacing.', treatments: ['Skin Analysis','Acne Treatment','Chemical Peels','Dermapen'], video: '/videos/dermatology.mp4' },
        { title: 'Injectables',        desc: 'Precision Botox, dermal fillers, and skin boosters administered by certified aesthetic physicians.',                          treatments: ['Botox','Dermal Fillers','GOURI Skin Booster','PDO Threads'],   video: '/videos/injectables.mp4' },
        { title: 'Laser & Light',      desc: 'Candela platform for hair removal, vascular therapy, pigment correction, and full skin rejuvenation.',                       treatments: ['Laser Hair Removal','Vascular Therapy','Skin Rejuvenation','Pigment Correction'], video: '/videos/laser.mp4' },
      ],
    },
    results: {
      eyebrow: 'Results & Reviews', headline: 'Proof, not\npromises.', drag: 'Drag to compare', before: 'Before', after: 'After',
      testimonial: { quote: 'I had a wonderful experience at Altheqa Medical Center! I tried the deep facial and laser treatments, and the results were amazing. My skin feels refreshed and glowing — highly recommended for anyone looking for quality skincare and top-notch service!', name: 'Verified Patient', tag: 'Deep Facial & Laser', stars: 5 },
    },
    doctors: {
      eyebrow: 'Our Specialists', headline: 'Names you\ncan trust.',
      items: [
        { name: 'Dr. Rose',     role: 'Dermatologist & Aesthetic Physician',                   note: 'Specialist from Türkiye', img: '/images/doctor-rose.jpg' },
        { name: 'Dr. Raya',     role: 'Specialist in Advanced Skincare & Beauty Enhancement', note: '',                         img: '/images/doctor-raya.jpg' },
        { name: 'Dr. Abdullah', role: 'General Practitioner',                                 note: '',                         img: '/images/doctor-abdullah.jpg' },
      ],
    },
    footer: {
      tagline: 'Luxury aesthetic and dermatology clinic in Al Wakrah, Doha, Qatar.',
      address: '760 Al Wakrah, Doha, Qatar', phone: '+974 4445 9000', hours: 'Open daily · Closes 9 PM',
      cta: 'Book Your Appointment on WhatsApp', col: 'Services',
      services: ['Dermatology & Skin','Injectables & Botox','Laser & Light','Slimming & Body','Hair Treatments'],
      copy: '© 2026 Altheqa Medical Center. All rights reserved.',
    },
  },
  ar: {
    dir: 'rtl' as const,
    nav: { services: 'الخدمات', results: 'النتائج', doctors: 'الأطباء', contact: 'تواصل', book: 'احجز الآن', toggle: 'English' },
    hero: {
      eyebrow: 'مجمع الثقة الطبي · الوكرة، الدوحة',
      headline: 'حيث تصبح\nالثقة جمالاً.',
      sub: 'طب الجلدية التجميلي، الحقن المتقدمة، وعلاجات الليزر التحويلية — بأيدي متخصصين موثوقين.',
      cta: 'احجز عبر واتساب', phone: '٤٤٤٥ ٩٠٠٠', reviews: '١٢٣ تقييم موثّق', rating: '٤٫٧',
    },
    stats: [
      { value: 12,  suffix: '+',  decimals: 0, label: 'سنة في الدوحة' },
      { value: 15,  suffix: 'k+', decimals: 0, label: 'عميل راضٍ' },
      { value: 7,   suffix: '',   decimals: 0, label: 'تخصصات طبية' },
      { value: 4.7, suffix: '★',  decimals: 1, label: 'تقييم Google' },
    ],
    services: {
      eyebrow: 'خدماتنا', headline: 'علاجات تُبرز\nشخصيتك.', watch: 'شاهد الإجراء',
      items: [
        { title: 'الجلدية والبشرة',   desc: 'تحليل وعلاج البشرة بمستوى طبي. إدارة حب الشباب، تصحيح التصبغات، والتقشير الاحترافي.', treatments: ['تحليل البشرة','علاج حب الشباب','تقشير كيميائي','ديرمابين'],                 video: '/videos/dermatology.mp4' },
        { title: 'الحقن التجميلية',   desc: 'البوتوكس والحشوات ومعززات البشرة بدقة على يد أطباء تجميل معتمدين.',                     treatments: ['بوتوكس','حشوات الجلد','حقن GOURI','خيوط PDO'],                            video: '/videos/injectables.mp4' },
        { title: 'الليزر والضوء',     desc: 'جهاز Candela لإزالة الشعر، الأوعية، التصبغات، وتجديد البشرة.',                          treatments: ['ليزر إزالة الشعر','علاج الأوعية','تجديد البشرة','تصحيح التصبغات'],      video: '/videos/laser.mp4' },
      ],
    },
    results: {
      eyebrow: 'النتائج والتقييمات', headline: 'إثبات لا\nوعود.', drag: 'اسحب للمقارنة', before: 'قبل', after: 'بعد',
      testimonial: { quote: 'كانت لي تجربة رائعة في مجمع الثقة الطبي! جرّبت التنظيف العميق للبشرة وعلاجات الليزر، وكانت النتائج مذهلة. بشرتي تشعر بالانتعاش والإشراق — أنصح به بشدة لكل من يبحث عن عناية عالية الجودة وخدمة متميزة!', name: 'مريضة موثّقة', tag: 'تنظيف عميق وليزر', stars: 5 },
    },
    doctors: {
      eyebrow: 'متخصصونا', headline: 'أسماء\nتثق بها.',
      items: [
        { name: 'د. روز',     role: 'طبيبة جلدية وأخصائية تجميل',              note: 'متخصصة من تركيا', img: '/images/doctor-rose.jpg' },
        { name: 'د. رايا',    role: 'أخصائية العناية المتقدمة بالبشرة وتجميلها', note: '',                img: '/images/doctor-raya.jpg' },
        { name: 'د. عبدالله', role: 'طبيب عام',                                 note: '',                img: '/images/doctor-abdullah.jpg' },
      ],
    },
    footer: {
      tagline: 'عيادة فاخرة للجلدية والتجميل في الوكرة، الدوحة، قطر.',
      address: '٧٦٠ الوكرة، الدوحة، قطر', phone: '+٩٧٤ ٤٤٤٥ ٩٠٠٠', hours: 'مفتوح يومياً · يغلق ٩ م',
      cta: 'احجز موعدك عبر واتساب', col: 'الخدمات',
      services: ['الجلدية والبشرة','الحقن والبوتوكس','الليزر والضوء','التنحيف والجسم','علاجات الشعر'],
      copy: '© ٢٠٢٦ مجمع الثقة الطبي. جميع الحقوق محفوظة.',
    },
  },
}

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
function CustomCursor() {
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)
  const rx = useSpring(mx, { stiffness: 140, damping: 20 })
  const ry = useSpring(my, { stiffness: 140, damping: 20 })
  const [state, setState] = useState<'default'|'hover'|'press'>('default')
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); if (!show) setShow(true) }
    const onOver = (e: MouseEvent) => {
      if ((e.target as Element).closest('a,button,[data-hover]')) setState('hover')
      else setState('default')
    }
    const onDown = () => setState('press')
    const onUp   = () => setState(s => s === 'press' ? 'default' : s)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup',   onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup',   onUp)
    }
  }, [mx, my, show])

  if (!show) return null
  const hover   = state === 'hover'
  const pressed = state === 'press'

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width:           hover ? 48 : pressed ? 22 : 30,
          height:          hover ? 48 : pressed ? 22 : 30,
          borderColor:     hover ? 'rgba(91,122,107,0.9)' : 'rgba(91,122,107,0.45)',
          backgroundColor: hover ? 'rgba(91,122,107,0.08)' : 'transparent',
          scale:           pressed ? 0.8 : 1,
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-[#5B7A6B]"
        style={{ x: mx, y: my, translateX: '-50%', translateY: '-50%', width: 6, height: 6 }}
        animate={{ scale: hover ? 0 : pressed ? 2.5 : 1, opacity: hover ? 0 : 1 }}
        transition={{ duration: 0.14 }}
      />
    </>
  )
}

// ─── 3D TILT CARD ─────────────────────────────────────────────────────────────
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const xp  = useMotionValue(0)
  const yp  = useMotionValue(0)
  const rotX = useSpring(useTransform(yp, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 22 })
  const rotY = useSpring(useTransform(xp, [-0.5, 0.5], [-6, 6]), { stiffness: 180, damping: 22 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    xp.set((e.clientX - left) / width  - 0.5)
    yp.set((e.clientY - top)  / height - 0.5)
  }
  const onLeave = () => { xp.set(0); yp.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ─── MAGNETIC WRAPPER ─────────────────────────────────────────────────────────
function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x   = useMotionValue(0)
  const y   = useMotionValue(0)
  const sx  = useSpring(x, { stiffness: 160, damping: 16 })
  const sy  = useSpring(y, { stiffness: 160, damping: 16 })

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    x.set((e.clientX - (left + width  / 2)) * strength)
    y.set((e.clientY - (top  + height / 2)) * strength)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-flex">
      <motion.div style={{ x: sx, y: sy }}>{children}</motion.div>
    </div>
  )
}

// ─── BEFORE / AFTER SLIDER ───────────────────────────────────────────────────
function BeforeAfterSlider({ src, labelB, labelA }: {
  src: string; labelB: string; labelA: string
}) {
  const ref      = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const move = useCallback((clientX: number) => {
    if (!ref.current) return
    const { left, width } = ref.current.getBoundingClientRect()
    setPos(Math.min(98, Math.max(2, ((clientX - left) / width) * 100)))
  }, [])
  // Single side-by-side composite: left half = before, right half = after.
  // Both layers share the image at 200% width and reveal opposite halves.
  const halfBg: React.CSSProperties = { backgroundImage: `url(${src})`, backgroundSize: '200% 100%', backgroundRepeat: 'no-repeat' }
  return (
    <div ref={ref}
      className="relative w-full aspect-[512/559] rounded-2xl overflow-hidden select-none"
      style={{ boxShadow: '0 12px 48px -10px rgba(35,48,43,.16)' }}
      onMouseDown={e => { dragging.current = true; move(e.clientX) }}
      onMouseMove={e => { if (dragging.current) move(e.clientX) }}
      onMouseUp={() => { dragging.current = false }}
      onMouseLeave={() => { dragging.current = false }}
      onTouchStart={e => move(e.touches[0].clientX)}
      onTouchMove={e => move(e.touches[0].clientX)}>
      {/* After = right half (base layer) */}
      <div className="absolute inset-0" style={{ ...halfBg, backgroundPosition: '100% 50%' }} />
      {/* Before = left half, revealed up to the slider position */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <div className="absolute inset-0" style={{ ...halfBg, backgroundPosition: '0% 50%' }} />
      </div>
      <div className="absolute top-0 bottom-0 w-0.5 bg-white/90 pointer-events-none" style={{ left: `${pos}%`, transform: 'translateX(-50%)', boxShadow: '0 0 12px rgba(0,0,0,.25)' }}>
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white flex items-center justify-center"
          style={{ boxShadow: '0 4px 20px rgba(35,48,43,.22)' }}
          onMouseDown={() => { dragging.current = true }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 4L2 10L7 16"  stroke="#5B7A6B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 4L18 10L13 16" stroke="#5B7A6B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <span className="absolute top-4 left-4 text-xs font-semibold text-[#23302B] bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full">{labelB}</span>
      <span className="absolute top-4 right-4 text-xs font-semibold text-white bg-[#5B7A6B]/90 backdrop-blur-sm px-3 py-1.5 rounded-full">{labelA}</span>
    </div>
  )
}

// ─── DOCTOR CARD ─────────────────────────────────────────────────────────────
function DoctorCard({ doc, i, displayFont }: {
  doc: (typeof content.en.doctors.items)[0]; i: number; displayFont: string
}) {
  const [err, setErr] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.12, duration: 0.5 }}>
      <TiltCard className="group">
        <div className="lift-card relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 bg-[#EFEBE3]">
          {/* Letter placeholder — always visible underneath */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl font-medium text-[#23302B]/[0.07]" style={{ fontFamily: displayFont }}>{doc.name[0]}</span>
          </div>
          {!err && (
            <img src={doc.img} alt={doc.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              onError={() => setErr(true)} draggable={false} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A2420]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B0894F]/50 to-transparent" />
        </div>
        <div className="text-xl font-medium text-[#23302B] mb-1" style={{ fontFamily: displayFont }}>{doc.name}</div>
        <div className="text-sm text-[#7C8A82] mb-1">{doc.role}</div>
        {doc.note && <div className="text-xs text-[#B0894F]">{doc.note}</div>}
      </TiltCard>
    </motion.div>
  )
}

// ─── EYEBROW ─────────────────────────────────────────────────────────────────
function Eyebrow({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-6 h-px bg-[#B0894F]" />
      <span className={`text-xs font-semibold tracking-[0.16em] uppercase ${light ? 'text-[#D4BC93]' : 'text-[#5B7A6B]'}`}>{label}</span>
    </div>
  )
}

// ─── ANIMATED GRADIENT BG (inline style helper) ──────────────────────────────
const gradStyle = (colors: string, duration = 20, reverse = false): React.CSSProperties => ({
  background: `linear-gradient(-45deg, ${colors})`,
  backgroundSize: '400% 400%',
  animation: `gradShift ${duration}s ease infinite${reverse ? ' reverse' : ''}`,
})

// ─── MESH GRADIENT BG ─────────────────────────────────────────────────────────
// Layered radial "blooms" over a base colour — reads as ambient light filling the
// section rather than a flat sweep. Drifts slowly via the gradShift keyframe.
const meshStyle = (base: string, image: string, duration = 26, reverse = false): React.CSSProperties => ({
  backgroundColor: base,
  backgroundImage: image,
  backgroundSize: '200% 200%',
  animation: `gradShift ${duration}s ease infinite${reverse ? ' reverse' : ''}`,
})
const MESH_STATS = `
  radial-gradient(55% 50% at 16% 22%, rgba(91,122,107,0.22) 0%, rgba(91,122,107,0) 62%),
  radial-gradient(50% 48% at 86% 26%, rgba(176,137,79,0.15) 0%, rgba(176,137,79,0) 58%),
  radial-gradient(62% 56% at 72% 96%, rgba(91,122,107,0.18) 0%, rgba(91,122,107,0) 68%)`

// ─── REACTIVE GRADIENT ────────────────────────────────────────────────────────
// A gradient layer that always drifts slowly (gradShift keyframe) and is "stirred"
// by the cursor: moving the mouse translates the whole field with a soft spring
// lag, so the background flows more the more you move. `image` is the full
// background-image (any gradient stack), `blend` controls how it sits on the base.
// Attaches to its parent (must be position:relative). Sits below content (z-0).
function ReactiveGradient({ image, blend = 'normal', size = '300% 300%', duration = 22, reach = 60 }: {
  image: string; blend?: string; size?: string; duration?: number; reach?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x   = useMotionValue(0)
  const y   = useMotionValue(0)
  const sx  = useSpring(x, { stiffness: 38, damping: 20, mass: 1.1 })
  const sy  = useSpring(y, { stiffness: 38, damping: 20, mass: 1.1 })
  useEffect(() => {
    const el = ref.current?.parentElement
    if (!el) return
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      x.set(((e.clientX - r.left) / r.width  - 0.5) * reach)
      y.set(((e.clientY - r.top)  / r.height - 0.5) * reach)
    }
    const leave = () => { x.set(0); y.set(0) }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, [x, y, reach])
  return (
    <motion.div ref={ref} aria-hidden
      className="absolute -inset-[18%] z-0 pointer-events-none"
      style={{
        x: sx, y: sy,
        backgroundImage: image,
        backgroundSize: size,
        mixBlendMode: blend as React.CSSProperties['mixBlendMode'],
        animation: `gradShift ${duration}s ease infinite`,
      }} />
  )
}
// Aurora ribbons — light, translucent sage/mint bands crossing on the diagonal.
const AURORA_SAGE = `
  linear-gradient(118deg, rgba(143,179,162,0) 2%, rgba(143,179,162,0.22) 20%, rgba(199,218,210,0.40) 38%, rgba(143,179,162,0) 56%),
  linear-gradient(72deg, rgba(170,198,184,0) 38%, rgba(170,198,184,0.18) 64%, rgba(206,224,215,0.30) 82%, rgba(170,198,184,0) 100%)`

// ─── COUNT-UP STAT ────────────────────────────────────────────────────────────
// Animates a number from 0 → value the first time it scrolls into view.
// Localises digits to Arabic-Indic when rtl, and respects reduced-motion.
function CountUp({ value, suffix = '', decimals = 0, rtl, font }: {
  value: number; suffix?: string; decimals?: number; rtl: boolean; font: string
}) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })
  const reduce = useReducedMotion()
  const fmt = (n: number) => {
    let s = n.toFixed(decimals)
    if (rtl) s = s.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]).replace('.', '٫')
    return s + suffix
  }
  const [text, setText] = useState(() => fmt(0))
  useEffect(() => {
    if (!inView) return
    if (reduce) { setText(fmt(value)); return }
    const controls = animate(0, value, {
      duration: 1.5, ease: [0.22, 0.61, 0.36, 1],
      onUpdate: v => setText(fmt(v)),
    })
    return () => controls.stop()
  }, [inView, value]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={ref} className="text-4xl md:text-5xl font-medium text-[#5B7A6B] mb-2 leading-none tabular-nums"
      style={{ fontFamily: font }}>
      {text}
    </div>
  )
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [lang,  setLang]  = useState<'en'|'ar'>('en')
  const [modal, setModal] = useState<string|null>(null)
  const t   = content[lang]
  const rtl = lang === 'ar'

  const displayFont = rtl ? '"Reem Kufi", sans-serif'          : '"Playfair Display", Georgia, serif'
  const bodyFont    = rtl ? '"Noto Sans Arabic", sans-serif'   : '"Inter", system-ui, sans-serif'

  // ── Scroll progress (top hairline) ──────────────────────────────────────────
  const { scrollYProgress } = useScroll()

  // ── Active section (nav highlight) + condensing nav ─────────────────────────
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const ids = ['services', 'results', 'doctors', 'contact']
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) })
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { obs.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  // ── Global mouse for headline parallax ──────────────────────────────────────
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const fn = (e: MouseEvent) => setMouse({
      x: (e.clientX / window.innerWidth  - 0.5),  // -0.5 … 0.5
      y: (e.clientY / window.innerHeight - 0.5),
    })
    window.addEventListener('mousemove', fn, { passive: true })
    return () => window.removeEventListener('mousemove', fn)
  }, [])

  // ── Hero section cursor-reactive gradient ────────────────────────────────────
  const [heroMouse, setHeroMouse] = useState({ x: 50, y: 70 })
  const heroRef = useRef<HTMLElement>(null)
  const onHeroMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return
    const { left, top, width, height } = heroRef.current.getBoundingClientRect()
    setHeroMouse({
      x: ((e.clientX - left) / width)  * 100,
      y: ((e.clientY - top)  / height) * 100,
    })
  }

  // Parallax offset for headings (subtle, ±4px)
  const px = mouse.x * 5
  const py = mouse.y * 3

  return (
    <div dir={t.dir} className="min-h-screen text-[#23302B]" style={{ fontFamily: bodyFont }}>

      {/* ── Fonts + keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&family=Reem+Kufi:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@300;400;500;600&display=swap');
        :root { --font-display: ${displayFont}; }
        html  { scroll-behavior: smooth; }
        @keyframes gradShift {
          0%, 100% { background-position: 0% 50%; }
          50%       { background-position: 100% 50%; }
        }
        /* Hero entrance — SSR-safe, choreographed via animation-delay */
        @keyframes heroRise {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-rise { opacity: 0; animation: heroRise 0.8s cubic-bezier(.21,.6,.35,1) forwards; }
        /* Conic silk sheen — oversized layer rotated slowly (CSS can't spin a conic in place) */
        @keyframes silkSpin {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to   { transform: translate(-50%,-50%) rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-rise { animation: none; opacity: 1; }
          .silk-spin { animation: none !important; }
        }
      `}</style>

      {/* ── Custom cursor (desktop only) ── */}
      <div className="hidden md:block"><CustomCursor /></div>

      {/* ── Scroll progress hairline ── */}
      <motion.div aria-hidden
        className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-gradient-to-r from-[#B0894F] via-[#D4BC93] to-[#B0894F]"
        style={{ scaleX: scrollYProgress, transformOrigin: rtl ? 'right' : 'left' }} />

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between gap-6 px-6 md:px-12 border-b transition-all duration-300 ${scrolled ? 'py-2.5 border-[#E4DFD5] shadow-[0_6px_28px_-14px_rgba(35,48,43,.28)]' : 'py-4 border-[#E4DFD5]/50'}`}
        style={gradStyle('#F6F4EF, #F2EEE8, #EDF2EF, #F6F4EF', 24)}>
        <a href="#" className="shrink-0">
          <img src="/images/LOGO.png" alt="مجمع الثقة الطبي — Altheqa Medical Center"
            className={`w-auto transition-all duration-300 ${scrolled ? 'h-9' : 'h-11'}`} />
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4D5B54]">
          {(['services','results','doctors','contact'] as const).map(k => {
            const active = activeSection === k
            return (
              <a key={k} href={`#${k}`} className="relative group/nl py-1">
                <span className={`transition-colors duration-200 ${active ? 'text-[#23302B]' : 'group-hover/nl:text-[#23302B]'}`}>{t.nav[k]}</span>
                <span className={`absolute bottom-0 inset-x-0 h-px bg-[#B0894F] transition-transform duration-300 origin-start ${active ? 'scale-x-100' : 'scale-x-0 group-hover/nl:scale-x-100'}`} />
              </a>
            )
          })}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
            className="text-xs font-semibold text-[#7C8A82] hover:text-[#23302B] transition-colors px-3 py-1.5 rounded-full border border-[#E4DFD5] hover:border-[#5B7A6B]/40">
            {t.nav.toggle}
          </button>
          <Magnetic>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-[#5B7A6B] hover:bg-[#4C6859] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200">
              <MessageCircle size={15} />{t.nav.book}
            </a>
          </Magnetic>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section ref={heroRef} onMouseMove={onHeroMove}
        className="relative min-h-screen flex items-end pb-20 md:pb-28 px-6 md:px-16 pt-24 overflow-hidden bg-[#1A2420]">
        {/* Video — desaturated + darkened so it sits inside the dark-green palette */}
        <video src="/videos/hero.mp4" autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'saturate(0.52) brightness(0.68) contrast(1.05)' }} />
        {/* Green color-grade — recolors the footage into the brand hue (duotone effect) */}
        <div className="absolute inset-0 bg-[#1E332B] mix-blend-color pointer-events-none" />
        {/* Flat green wash to deepen and unify */}
        <div className="absolute inset-0 bg-[#0E1C18]/38 pointer-events-none" />
        {/* Bottom-weighted gradient for headline legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1C18] via-[#0E1C18]/55 to-[#0E1C18]/20 pointer-events-none" />
        {/* Vignette — darkens edges so motion stays a quiet ambient texture */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(125% 95% at 72% 28%, transparent 0%, rgba(14,28,24,0.45) 68%, #0E1C18 100%)' }} />
        {/* Cursor-reactive sage glow — follows mouse */}
        <div className="absolute inset-0 transition-all duration-700 ease-out pointer-events-none"
          style={{ background: `radial-gradient(ellipse 55% 45% at ${heroMouse.x}% ${heroMouse.y}%, rgba(91,122,107,0.13) 0%, transparent 70%)` }} />
        {/* Brass top hairline */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B0894F]/40 to-transparent" />

        <div className="relative z-10 w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-end">
          <div>
            <div className="hero-rise flex items-center gap-3 mb-7" style={{ animationDelay: '0.15s' }}>
              <div className="w-7 h-px bg-[#B0894F]" />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#D4BC93] uppercase">{t.hero.eyebrow}</span>
            </div>
            {/* Headline — CSS reveal on wrapper, cursor parallax on the inner h1 */}
            <div className="hero-rise" style={{ animationDelay: '0.28s' }}>
              <h1 className="text-5xl md:text-[5.5rem] font-medium leading-[1.06] text-white mb-6 whitespace-pre-line will-change-transform"
                style={{ fontFamily: displayFont, transform: `translate(${px}px, ${py}px)`, transition: 'transform 0.4s cubic-bezier(.25,.46,.45,.94)' }}>
                {t.hero.headline}
              </h1>
            </div>
            <p className="hero-rise text-white/55 text-lg leading-relaxed mb-10 max-w-lg" style={{ animationDelay: '0.41s' }}>{t.hero.sub}</p>
            <div className="hero-rise flex flex-wrap items-center gap-4" style={{ animationDelay: '0.54s' }}>
              <Magnetic>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#22C55E] text-white font-semibold text-base px-8 py-4 rounded-full transition-colors duration-200 shadow-lg shadow-[#25D366]/20">
                  <MessageCircle size={18} />{t.hero.cta}
                </a>
              </Magnetic>
              <Magnetic>
                <a href="tel:+97444459000"
                  className="flex items-center gap-2.5 border border-white/[0.14] hover:border-white/30 text-white/70 hover:text-white font-medium text-base px-8 py-4 rounded-full transition-all duration-200">
                  <Phone size={16} />{t.hero.phone}
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Rating card — CSS reveal on wrapper, cursor parallax on the inner card */}
          <div className="hidden md:flex justify-end hero-rise" style={{ animationDelay: '0.67s' }}>
            <div
              className="bg-white/[0.07] backdrop-blur-2xl border border-white/[0.11] rounded-2xl p-8 w-68"
              style={{ transform: `translate(${-px * 0.6}px, ${-py * 0.6}px)`, transition: 'transform 0.5s cubic-bezier(.25,.46,.45,.94)' }}>
              <div className="flex items-center gap-1.5 mb-3">
                {[...Array(5)].map((_,i) => <Star key={i} size={16} className="fill-[#B0894F] text-[#B0894F]" />)}
              </div>
              <div className="text-5xl font-medium text-white mb-1" style={{ fontFamily: displayFont }}>{t.hero.rating}</div>
              <div className="text-sm text-white/45 mb-6">{t.hero.reviews}</div>
              <div className="border-t border-white/[0.08] pt-5 flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[9px] font-bold text-blue-600 shrink-0">G</span>
                <span className="text-xs text-white/35 leading-snug">Google Reviews<br />Altheqa Medical Center</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STATS ── */}
      <section className="py-16 px-6 md:px-16 border-b border-[#E4DFD5]"
        style={meshStyle('#FCFCFA', MESH_STATS, 24)}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {t.stats.map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09, duration: 0.45 }}
              className="text-center">
              <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} rtl={rtl} font={displayFont} />
              <div className="text-sm text-[#7C8A82] font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 md:py-32 px-6 md:px-16"
        style={{ background: '#F4F1EA' }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <Eyebrow label={t.services.eyebrow} />
            <h2 className="text-4xl md:text-5xl font-medium text-[#23302B] whitespace-pre-line leading-[1.1] will-change-transform"
              style={{ fontFamily: displayFont, transform: `translate(${px * 0.6}px, ${py * 0.4}px)`, transition: 'transform 0.45s cubic-bezier(.25,.46,.45,.94)' }}>
              {t.services.headline}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {t.services.items.map((svc, i) => {
              const Icon = SERVICE_ICONS[i]
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}>
                  <TiltCard className="lift-card group bg-white border border-[#E4DFD5] rounded-2xl p-8 hover:border-[#5B7A6B]/40 flex flex-col h-full">
                    {/* Inner highlight on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#EDF2EF]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />
                    <div className="mb-6 relative"><Icon /></div>
                    <h3 className="text-xl font-medium text-[#23302B] mb-3 relative" style={{ fontFamily: displayFont }}>{svc.title}</h3>
                    <p className="text-sm text-[#7C8A82] leading-relaxed mb-6 flex-1 relative">{svc.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-7 relative">
                      {svc.treatments.map((tr, j) => (
                        <span key={j} className="text-xs text-[#5B7A6B] border border-[#C3D2C9] bg-[#EDF2EF] hover:bg-[#C3D2C9]/40 px-3 py-1 rounded-full transition-colors duration-150">{tr}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 mb-5 relative">
                      <div className="h-px flex-1 bg-[#E4DFD5]" />
                      <div className="w-1.5 h-1.5 bg-[#B0894F] rotate-45 shrink-0" />
                      <div className="h-px w-8 bg-[#B0894F]/35" />
                    </div>
                    <button onClick={() => setModal(svc.video)}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#5B7A6B] hover:text-[#4C6859] transition-colors relative group/btn">
                      <span className="w-8 h-8 rounded-full border border-[#C3D2C9] flex items-center justify-center group-hover/btn:border-[#5B7A6B] group-hover/btn:bg-[#EDF2EF] transition-all duration-200">
                        <Play size={11} className="translate-x-px text-[#5B7A6B]" />
                      </span>
                      {t.services.watch}
                    </button>
                  </TiltCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── RESULTS ── */}
      <section id="results" className="relative overflow-hidden py-24 md:py-32 px-6 md:px-16"
        style={{ background: 'linear-gradient(170deg, #F1F5F2 0%, #E7F0EC 50%, #DAE8E3 100%)' }}>
        <ReactiveGradient image={AURORA_SAGE} blend="normal" size="320% 320%" duration={18} reach={80} />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="mb-14">
            <Eyebrow label={t.results.eyebrow} />
            <h2 className="text-4xl md:text-5xl font-medium text-[#23302B] whitespace-pre-line leading-[1.1] will-change-transform"
              style={{ fontFamily: displayFont, transform: `translate(${px * 0.6}px, ${py * 0.4}px)`, transition: 'transform 0.45s cubic-bezier(.25,.46,.45,.94)' }}>
              {t.results.headline}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: rtl ? 24 : -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}>
              <BeforeAfterSlider src="/images/before-after.jpg" labelB={t.results.before} labelA={t.results.after} />
              <p className="text-center text-xs text-[#7C8A82] mt-3">{t.results.drag}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: rtl ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex flex-col gap-5">
              <span className="text-6xl text-[#B0894F] leading-none" style={{ fontFamily: displayFont }}>"</span>
              <blockquote className="text-xl md:text-2xl text-[#23302B] leading-[1.55] italic" style={{ fontFamily: displayFont }}>
                {t.results.testimonial.quote}
              </blockquote>
              <div className="flex items-center gap-1">
                {[...Array(t.results.testimonial.stars)].map((_,i) => <Star key={i} size={15} className="fill-[#B0894F] text-[#B0894F]" />)}
              </div>
              <div className="border-t border-[#E4DFD5] pt-5">
                <div className="font-semibold text-[#23302B] text-sm">{t.results.testimonial.name}</div>
                <div className="text-xs text-[#7C8A82] mt-1">{t.results.testimonial.tag}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── DOCTORS ── */}
      <section id="doctors" className="relative overflow-hidden py-24 md:py-32 px-6 md:px-16"
        style={{ background: '#F3EEE4' }}>
        {/* Conic silk sheen — oversized conic layer rotating slowly behind the content */}
        <div aria-hidden className="silk-spin absolute top-1/2 left-1/2 w-[230%] aspect-square z-0 pointer-events-none"
          style={{ transform: 'translate(-50%,-50%)', backgroundImage: 'conic-gradient(from 0deg at 50% 50%, #F3EEE4, #E6EFEA, #F2EDE3, #EAEFE8, #EFE9DC, #E8EEEA, #F2EDE3, #F3EEE4)', animation: 'silkSpin 90s linear infinite' }} />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="mb-14">
            <Eyebrow label={t.doctors.eyebrow} />
            <h2 className="text-4xl md:text-5xl font-medium text-[#23302B] whitespace-pre-line leading-[1.1] will-change-transform"
              style={{ fontFamily: displayFont, transform: `translate(${px * 0.6}px, ${py * 0.4}px)`, transition: 'transform 0.45s cubic-bezier(.25,.46,.45,.94)' }}>
              {t.doctors.headline}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.doctors.items.map((doc, i) => (
              <DoctorCard key={i} doc={doc} i={i} displayFont={displayFont} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contact" className="bg-[#23302B] border-t border-white/[0.06] pt-20 pb-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#B0894F]/40 mx-auto mb-10" />
            <h2 className="text-3xl md:text-4xl font-medium text-white mb-8" style={{ fontFamily: displayFont }}>
              {t.footer.cta}
            </h2>
            <Magnetic strength={0.18}>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#22C55E] text-white font-semibold text-lg px-10 py-5 rounded-full transition-colors duration-200">
                <MessageCircle size={22} />WhatsApp
              </a>
            </Magnetic>
          </div>

          <div className="grid md:grid-cols-3 gap-10 py-10 border-t border-white/[0.06] mb-8">
            <div>
              <img src="/images/LOGO.png" alt="مجمع الثقة الطبي — Altheqa Medical Center"
                className="h-20 w-auto mb-5" />
              <p className="text-sm text-white/35 leading-relaxed max-w-xs">{t.footer.tagline}</p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 text-white/45"><MapPin size={14} className="text-[#B0894F] mt-0.5 shrink-0" />{t.footer.address}</div>
              <div className="flex items-center gap-3 text-white/45"><Phone  size={14} className="text-[#B0894F] shrink-0" />{t.footer.phone}</div>
              <div className="flex items-center gap-3 text-white/45"><Clock  size={14} className="text-[#B0894F] shrink-0" />{t.footer.hours}</div>
            </div>
            <div className="text-sm text-white/35">
              <div className="font-semibold text-white/45 mb-3 text-xs tracking-widest uppercase">{t.footer.col}</div>
              <div className="space-y-2.5">
                {t.footer.services.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 hover:text-white/70 transition-colors duration-150">
                    <ChevronRight size={12} className="text-[#B0894F] shrink-0" />{s}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center text-xs text-white/18 border-t border-white/[0.05] pt-6">{t.footer.copy}</div>
        </div>
      </footer>

      {/* ── VIDEO MODAL ── */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2420]/92 backdrop-blur-md p-4 md:p-10"
            onClick={() => setModal(null)}>
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.93, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative w-full max-w-3xl aspect-video bg-[#1A2420] rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 40px 80px rgba(0,0,0,.5)' }}
              onClick={e => e.stopPropagation()}>
              <video src={modal} autoPlay controls className="w-full h-full" />
              <button onClick={() => setModal(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
```

## app/globals.css
```css
@import "tailwindcss";

*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
img, video { display: block; max-width: 100%; }

/* Hide system cursor on desktop — replaced by custom cursor */
@media (pointer: fine) {
  * { cursor: none !important; }
}

/* Subtle gradient animation for section backgrounds */
@keyframes gradShift {
  0%, 100% { background-position: 0% 50%; }
  50%       { background-position: 100% 50%; }
}

/* Text selection */
::selection { background: rgba(91,122,107,.22); color: #23302B; }

/* Scrollbar */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: #F6F4EF; }
::-webkit-scrollbar-thumb { background: #C3D2C9; border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: #5B7A6B; }

/* Card lighting — lit from above: top highlight + layered contact/ambient shadow,
   deepening on hover so the card visibly lifts toward the viewer. */
.lift-card {
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.9),
    0 2px 5px rgba(35,48,43,.08),
    0 22px 46px -18px rgba(35,48,43,.34);
  transition: box-shadow .35s ease, border-color .3s ease;
}
.lift-card:hover {
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.95),
    0 6px 14px rgba(35,48,43,.10),
    0 36px 66px -18px rgba(35,48,43,.46);
}
```

## app/layout.tsx
```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Altheqa Medical Center | Luxury Aesthetic Clinic — Al Wakrah, Doha",
  description:
    "Altheqa Medical Center offers premium dermatology, injectables, laser treatments, and aesthetic medicine in Al Wakrah, Doha, Qatar.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
```

## package.json
```json
{
  "name": "altheqa-pitch",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "framer-motion": "^12.40.0",
    "lucide-react": "^1.20.0",
    "next": "16.2.9",
    "react": "19.2.4",
    "react-dom": "19.2.4"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```
