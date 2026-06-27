'use client'

import { useState, useRef, useCallback, useEffect, useId } from 'react'
import {
  motion, AnimatePresence,
  useMotionValue, useSpring, useTransform,
  useScroll, useReducedMotion, useInView, animate,
} from 'framer-motion'
import { Phone, MessageCircle, Star, MapPin, Clock, X, Play, ChevronRight, Send } from 'lucide-react'

const WA_URL =
  'https://wa.me/97466222815?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Verdi%20Clinic%20Medical%20Center.'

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
const DentalIcon = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden>
    <path d="M17 11 Q21 7.5 26 10 Q31 7.5 35 11 Q40 15 38.5 24 Q37.5 31 35 39 Q33.5 44 31 44 Q28.5 44 28 38 Q27.5 33 26 33 Q24.5 33 24 38 Q23.5 44 21 44 Q18.5 44 17 39 Q14.5 31 13.5 24 Q12 15 17 11 Z"
      stroke="#5B7A6B" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    <path d="M21 17 Q26 14.5 31 17" stroke="#B0894F" strokeWidth="1" strokeLinecap="round" opacity=".6" />
  </svg>
)
const SERVICE_ICONS = [DermIcon, InjectIcon, DentalIcon]

// ─── BILINGUAL CONTENT ────────────────────────────────────────────────────────
const content = {
  en: {
    dir: 'ltr' as const,
    nav: { services: 'Services', results: 'Results', doctors: 'Doctors', contact: 'Contact', book: 'Book Now', toggle: 'العربية' },
    hero: {
      eyebrow: 'Verdi Clinic Medical Center · Al Luqta & Al Messila, Doha',
      headline: 'Everything\nyou can imagine\nis real.',
      sub: 'Aesthetic dermatology, advanced injectables, dental aesthetics, and transformative treatments — delivered by specialists who make every vision real.',
      cta: 'Book on WhatsApp', phone: '4444 1393', reviews: '200+ verified reviews', rating: '4.8',
    },
    stats: [
      { value: 8,   suffix: '+',  decimals: 0, label: 'Years in Doha' },
      { value: 20,  suffix: 'k+', decimals: 0, label: 'Clients Served' },
      { value: 5,   suffix: '',   decimals: 0, label: 'Specialties' },
      { value: 4.8, suffix: '★',  decimals: 1, label: 'Google Rating' },
    ],
    services: {
      eyebrow: 'Our Services', headline: 'Treatments that\ndefine you.', watch: 'Watch procedure',
      items: [
        { title: 'Dermatology & Skin', desc: 'Medical-grade skin analysis and targeted treatment. Acne management, pigmentation correction, professional resurfacing, and skin booster therapies.', treatments: ['Skin Analysis','Acne Treatment','Chemical Peels','Dermapen'], video: '/videos/skincarefinal.mp4' },
        { title: 'Aesthetics & Injectables', desc: 'Precision Botox, dermal fillers, Madero therapy, and non-surgical face lifting — administered by certified aesthetic physicians for natural, refined results.', treatments: ['Botox','Dermal Fillers','Madero Therapy','PDO Threads'], video: '/videos/botoxfinal.mp4' },
        { title: 'Dental Aesthetics', desc: 'Smile design, laser tooth whitening, and dental cosmetic treatments that complete your transformation with confidence.', treatments: ['Laser Whitening','Smile Design','Permanent Makeup','Teeth Polishing'], video: '/videos/laserfinal.mp4' },
      ],
    },
    results: {
      eyebrow: 'Results & Reviews', headline: 'Proof, not\npromises.', drag: 'Drag to compare', before: 'Before', after: 'After',
      testimonial: { quote: 'I had an incredible experience at Verdi Clinic! The skin treatments and aesthetic procedures were top-tier — the team is professional, caring, and the results speak for themselves. My skin has never looked better. Highly recommended for anyone who wants real, visible results!', name: 'Verified Patient', tag: 'Skin Treatment & Aesthetics', stars: 5 },
    },
    doctors: {
      eyebrow: 'Our Specialists', headline: 'Names you\ncan trust.',
      items: [
        { name: 'Dr. Aisha', role: 'Dermatologist & Aesthetic Physician',                   note: '', img: '/images/doctor-aisha.jpg', pos: '50% 20%' },
        { name: 'Dr. Zaina',     role: 'Specialist in Advanced Skincare & Beauty Enhancement', note: '',                       img: '/images/doctor-zaina.jpg', pos: '50% 20%' },
        { name: 'Dr. Ahmed',     role: 'General Practitioner',                                 note: '',                       img: '/images/doctor-ahmed.jpg', pos: '50% 8%' },
      ],
    },
    footer: {
      tagline: 'Luxury aesthetic, dermatology & dental clinic in Al Messila, Doha, Qatar.',
      about: 'About us',
      aboutText: 'Verdi Clinic Medical Center is a premium multi-specialty aesthetic destination in Doha, where every treatment is crafted to turn your vision into reality. Our team of certified specialists delivers dermatology, aesthetic medicine, and dental care to the highest international standards.',
      contactHead: 'Contact us',
      address: 'Al Luqta Branch & Al Messila Branch\nDoha, Qatar', phone: '+974 4444 1393', hours: '9 AM – 9 PM Daily',
      cta: 'Book Your Appointment on WhatsApp', col: 'Our Services',
      services: ['Dermatology & Skin','Aesthetics & Injectables','Dental Aesthetics','Permanent Makeup','Body Treatments'],
      copy: '© 2026 Verdi Clinic.',
      findUs: 'Find us', branchA: 'Al Luqta Branch', branchB: 'Al Messila Branch',
    },
    chat: {
      launch: 'Ask us anything',
      title: 'Verdi Clinic Assistant',
      subtitle: 'Typically replies instantly',
      greeting: "Hello! 👋 I'm the Verdi Clinic assistant. Ask me about our treatments, doctors, hours or location.",
      placeholder: 'Type your question…',
      send: 'Send',
      nudge: 'Questions? Ask me 👋',
      suggestionsLabel: 'Popular questions',
      suggestions: ['Do you offer Botox?', 'What treatments do you have?', 'Where are you located?', 'What are your opening hours?'],
    },
  },
  ar: {
    dir: 'rtl' as const,
    nav: { services: 'الخدمات', results: 'النتائج', doctors: 'الأطباء', contact: 'التواصل', book: 'احجز الآن', toggle: 'English' },
    hero: {
      eyebrow: 'مركز فيردي الطبي · اللقطة والمسيلة، الدوحة',
      headline: 'كل ما تتخيّلينه\nهو حقيقة.',
      sub: 'طب جلدي تجميلي، حقن متطورة، جماليات أسنان، وعلاجات متحوّلة — بأيدي متخصصين يجعلون رؤيتك واقعاً.',
      cta: 'احجز عبر واتساب', phone: '٤٤٤٤ ١٣٩٣', reviews: '٢٠٠+ تقييم موثّق', rating: '٤٫٨',
    },
    stats: [
      { value: 8,   suffix: '+',  decimals: 0, label: 'سنة في الدوحة' },
      { value: 20,  suffix: 'k+', decimals: 0, label: 'عميل تمت خدمتهم' },
      { value: 5,   suffix: '',   decimals: 0, label: 'تخصص طبي' },
      { value: 4.8, suffix: '★',  decimals: 1, label: 'تقييم جوجل' },
    ],
    services: {
      eyebrow: 'خدماتنا', headline: 'علاجات تُعرِّفكِ\nمن أنتِ.', watch: 'شاهد الإجراء',
      items: [
        { title: 'الجلدية والبشرة',   desc: 'تحليل طبي متعمق للبشرة وعلاج موجّه. إدارة حب الشباب، تصحيح التصبغات، تجديد احترافي، وعلاجات معززات البشرة.', treatments: ['تحليل البشرة','علاج حب الشباب','تقشير كيميائي','ديرماپن'],     video: '/videos/skincarefinal.mp4' },
        { title: 'الجماليات والحقن',   desc: 'بوتكس دقيق، فيلرات جلدية، ماديرو ثيرابي، ورفع الوجه بدون جراحة — بأيدي أطباء تجميليين معتمدين لنتائج طبيعية ومتناسقة.', treatments: ['بوتوكس','فيلر جلدي','ماديرو ثيرابي','خيوط PDO'], video: '/videos/botoxfinal.mp4' },
        { title: 'جماليات الأسنان',    desc: 'تصميم الابتسامة وتبييض الأسنان بالليزر وعلاجات تجميل الأسنان التي تُكمل تحوّلكِ بثقة وأناقة.', treatments: ['تبييض بالليزر','تصميم الابتسامة','مكياج دائم','تلميع الأسنان'],           video: '/videos/laserfinal.mp4' },
      ],
    },
    results: {
      eyebrow: 'النتائج والمراجعات', headline: 'دليل،\nلا وعود.', drag: 'اسحب للمقارنة', before: 'قبل', after: 'بعد',
      testimonial: { quote: 'تجربتي في مركز فيردي كانت استثنائية! العلاجات الجلدية والإجراءات التجميلية كانت على أعلى مستوى — الفريق محترف ومهتم والنتائج تتحدث عن نفسها. بشرتي لم تبدُ هكذا من قبل. أنصح به بشدة لكل من يريد نتائج حقيقية ومرئية!', name: 'مريضة موثّقة', tag: 'علاج البشرة والجماليات', stars: 5 },
    },
    doctors: {
      eyebrow: 'متخصصونا', headline: 'أسماء\nتثق بها.',
      items: [
        { name: 'د. عائشة',   role: 'طبيبة أمراض جلدية وطب تجميلي',                 note: '', img: '/images/doctor-aisha.jpg', pos: '50% 20%' },
        { name: 'د. زينة',    role: 'متخصصة في العناية المتقدمة بالبشرة وتحسين الجمال', note: '',              img: '/images/doctor-zaina.jpg', pos: '50% 20%' },
        { name: 'د. أحمد', role: 'طبيب عام',                                       note: '',              img: '/images/doctor-ahmed.jpg', pos: '50% 8%' },
      ],
    },
    footer: {
      tagline: 'عيادة فاخرة للجماليات والجلدية والأسنان في المسيلة، الدوحة، قطر.',
      about: 'من نحن',
      aboutText: 'مركز فيردي الطبي وجهة جمالية متعددة التخصصات في الدوحة، حيث يُصمَّم كل علاج ليحوّل رؤيتكِ إلى واقع. يقدم فريقنا من المتخصصين المعتمدين خدمات الجلدية، الطب التجميلي، وطب الأسنان وفق أعلى المعايير الدولية.',
      contactHead: 'تواصل معنا',
      address: 'فرع اللقطة وفرع المسيلة\nالدوحة، قطر', phone: '+٩٧٤ ٤٤٤٤ ١٣٩٣', hours: 'يومياً ٩ ص – ٩ م',
      cta: 'احجز موعدك عبر واتساب', col: 'خدماتنا',
      services: ['الجلدية والبشرة','الجماليات والحقن','جماليات الأسنان','مكياج دائم','علاجات الجسم'],
      copy: '© ٢٠٢٦ مركز فيردي.',
      findUs: 'موقعنا', branchA: 'فرع اللقطة', branchB: 'فرع المسيلة',
    },
    chat: {
      launch: 'اسألنا أي شيء',
      title: 'مساعد فيردي',
      subtitle: 'يرد فوراً عادةً',
      greeting: 'مرحباً! 👋 أنا مساعد مركز فيردي. اسألني عن علاجاتنا، أطبائنا، مواعيد العمل أو الموقع.',
      placeholder: 'اكتب سؤالك…',
      send: 'إرسال',
      nudge: 'لديك أسئلة؟ اسألني 👋',
      suggestionsLabel: 'أسئلة شائعة',
      suggestions: ['هل تقدمون بوتوكس؟', 'ما هي علاجاتكم؟', 'أين أنتم؟', 'ما هي أوقات عملكم؟'],
    },
  },
}

// ─── CHAT ASSISTANT KNOWLEDGE BASE ────────────────────────────────────────────
// Pitch prototype: a fully client-side assistant — no network or API key, so it always
// works in a live demo, costs nothing, and never goes off-brand. It layers light
// conversation (greetings, small talk, follow-ups) over an FAQ about the clinic; every
// service answer ends with the contact line, per the brief.
// (The production build swaps this matcher for the Claude API.)
const CHAT_CONTACT = {
  en: 'For details tailored to you, just contact us on 4444 1393 or on WhatsApp.',
  ar: 'للحصول على تفاصيل مخصّصة لك، تواصل معنا على ٤٤٤٤ ١٣٩٣ أو عبر واتساب.',
}
type ChatIntent = { kw: string[]; en: string; ar: string }
const CHAT_INTENTS: ChatIntent[] = [
  { kw: ['botox', 'بوتوكس'],
    en: 'Yes — we offer Botox, performed by certified aesthetic physicians using premium products for natural, refined results.',
    ar: 'نعم — نقدّم البوتوكس على يد أطباء تجميل معتمدين وبمنتجات عالية الجودة لنتائج طبيعية ومتقنة.' },
  { kw: ['filler', 'dermal', 'فيلر', 'حشو'],
    en: 'Absolutely — we provide dermal fillers to restore volume and contour, administered by our specialist doctors.',
    ar: 'بالتأكيد — نوفّر الحشوات (الفيلر) لاستعادة الحجم ونحت الملامح على يد أطبائنا المتخصصين.' },
  { kw: ['laser', 'hair removal', 'ليزر', 'الشعر'],
    en: 'Yes — we use the advanced Candela laser platform for hair removal, pigmentation and full skin rejuvenation.',
    ar: 'نعم — نستخدم منصة Candela المتقدمة لليزر لإزالة الشعر وعلاج التصبغات وتجديد البشرة بالكامل.' },
  { kw: ['acne', 'حب الشباب'],
    en: 'Yes — our dermatologists offer medical-grade acne treatment with a plan built around your skin.',
    ar: 'نعم — يقدّم أطباؤنا علاجاً طبياً لحب الشباب وفق خطة مصمّمة لبشرتك.' },
  { kw: ['dermapen', 'microneedl', 'ديرمابين'],
    en: 'Yes — we offer Dermapen microneedling to improve texture, scars and overall skin quality.',
    ar: 'نعم — نقدّم الديرمابين (الوخز الدقيق) لتحسين الملمس وآثار الندبات وجودة البشرة.' },
  { kw: ['thread', 'pdo', 'خيوط'],
    en: 'Yes — we perform PDO thread lifts for a subtle, non-surgical lift and firmer contours.',
    ar: 'نعم — ننفّذ شدّ الوجه بخيوط PDO لرفعٍ لطيف غير جراحي وملامح أكثر شداً.' },
  { kw: ['gouri', 'booster', 'glow', 'جوري', 'نضارة', 'معزز'],
    en: 'Yes — we offer GOURI and other skin boosters for deep hydration and a natural glow.',
    ar: 'نعم — نوفّر حقن GOURI ومعزّزات البشرة لترطيب عميق وإشراقة طبيعية.' },
  { kw: ['slim', 'weight', 'fat', 'body', 'تنحيف', 'وزن', 'الجسم'],
    en: 'Yes — we offer slimming and body treatments tailored to your goals after a consultation.',
    ar: 'نعم — نقدّم برامج التنحيف والعناية بالجسم المصمّمة وفق أهدافك بعد الاستشارة.' },
  { kw: ['skin', 'dermat', 'facial', 'pigment', 'peel', 'جلد', 'بشرة', 'تقشير', 'فيشل', 'تصبغ'],
    en: 'Yes — our dermatology team covers skin analysis, pigmentation correction, chemical peels and professional facials.',
    ar: 'نعم — يغطّي فريق الجلدية لدينا تحليل البشرة وتصحيح التصبغات والتقشير الكيميائي والعناية الاحترافية بالوجه.' },
  { kw: ['dental', 'teeth', 'tooth', 'whitening', 'smile', 'أسنان', 'تبييض', 'ابتسامة', 'ضرس'],
    en: 'Yes — we offer dental aesthetic treatments including laser teeth whitening and smile design, performed by our dental aesthetics specialist.',
    ar: 'نعم — نقدّم علاجات جماليات الأسنان بما فيها تبييض الأسنان بالليزر وتصميم الابتسامة على يد متخصصة جماليات الأسنان لدينا.' },  { kw: ['price', 'cost', 'how much', 'fee', 'سعر', 'تكلفة', 'كم', 'اسعار', 'أسعار'],
    en: 'Pricing depends on your personalised treatment plan, which we set during a consultation.',
    ar: 'تعتمد الأسعار على خطة العلاج المخصّصة لك، والتي نحدّدها خلال استشارة.' },
  { kw: ['hour', 'open', 'close', 'time', 'timing', 'when', 'ساعات', 'الدوام', 'مفتوح', 'وقت', 'متى'],
    en: 'We are open daily and close at 9 PM.',
    ar: 'نحن مفتوحون يومياً ونغلق الساعة ٩ مساءً.' },
  { kw: ['where', 'location', 'address', 'direction', 'map', 'اين', 'أين', 'موقع', 'عنوان', 'مكان'],
    en: 'We are located in Al Messila, Doha, Qatar.',
    ar: 'نقع في المسيلة، الدوحة، قطر.' },
  { kw: ['doctor', 'specialist', 'physician', 'team', 'staff', 'aisha', 'ahmed', 'zaina', 'dentist', 'طبيب', 'اطباء', 'أطباء', 'دكتور', 'اخصائي', 'أخصائي'],
    en: 'Our team includes Dr. Aisha (Dermatologist & Aesthetic Physician), Dr. Zaina (Advanced Skincare Specialist), and Dr. Ahmed (General Practitioner).',
    ar: 'يضم فريقنا د. عائشة (طبيبة جلدية وطب تجميلي)، د. زينة (أخصائية العناية المتقدمة بالبشرة)، ود. أحمد (طبيب عام).' },
  { kw: ['book', 'appointment', 'reserve', 'schedule', 'consult', 'visit', 'حجز', 'احجز', 'موعد', 'استشارة', 'زيارة'],
    en: "We'd love to welcome you — the easiest way to book is through WhatsApp or a quick call.",
    ar: 'يسعدنا استقبالك — أسهل طريقة للحجز عبر واتساب أو مكالمة سريعة.' },
  { kw: ['treatment', 'service', 'offer', 'procedure', 'options', 'what do you have', 'علاج', 'خدمة', 'خدمات', 'عندكم', 'تقدمون'],
    en: 'We offer a full range of aesthetic treatments — Botox and fillers, dermatology, laser and skin rejuvenation, Dermapen, PDO threads, skin boosters, dental aesthetics (smile design & whitening), and permanent makeup — all led by our specialist doctors.',
    ar: 'نقدّم مجموعة كاملة من علاجات التجميل والجلدية — البوتوكس والفيلر، الليزر وتجديد البشرة، الديرماپن، خيوط PDO، معزّزات البشرة، جماليات الأسنان (تصميم الابتسامة والتبييض)، والمكياج الدائم — جميعها بإشراف أطبائنا المتخصصين.' },
]
// Conversational intents (greetings, small talk). Checked only after the service FAQ,
// so a real question like "hi, do you do laser?" still gets the laser answer.
type ConvIntent = { id: string; kw: string[] }
const CHAT_CONV: ConvIntent[] = [
  { id: 'greeting',  kw: ['hi', 'hey', 'hello', 'hiya', 'salam', 'assalam', 'greetings', 'good morning', 'good evening', 'good afternoon', 'مرحبا', 'مرحباً', 'السلام', 'اهلا', 'أهلا', 'هلا', 'هاي'] },
  { id: 'howareyou', kw: ['how are you', 'how r u', 'how are u', "how's it going", 'hows it going', 'كيف حالك', 'كيفك', 'شلونك', 'اخبارك', 'أخبارك'] },
  { id: 'deny',      kw: ['no', 'nope', 'nah', 'not now', 'no thanks', 'no thank', 'that is all', "that's all", 'لا', 'كلا', 'لا شكرا'] },
  { id: 'thanks',    kw: ['thank', 'thanks', 'thx', 'appreciate', 'شكرا', 'شكراً', 'مشكور', 'يعطيك', 'تسلم'] },
  { id: 'bye',       kw: ['bye', 'goodbye', 'see you', 'good night', 'take care', 'مع السلامة', 'وداعا', 'باي'] },
  { id: 'affirm',    kw: ['yes', 'yeah', 'yep', 'yup', 'sure', 'ok', 'okay', 'of course', 'please do', 'نعم', 'اجل', 'أجل', 'اكيد', 'أكيد', 'تمام', 'ايوه', 'ايوا'] },
  { id: 'mood',      kw: ['good', 'great', 'fine', 'well', 'amazing', 'wonderful', 'doing good', 'doing well', 'بخير', 'الحمدلله', 'الحمد لله', 'تمام والحمد لله'] },
  { id: 'help',      kw: ['help', 'menu', 'what can you do', 'support', 'مساعدة', 'ساعدني'] },
]

// Rotating follow-up prompts so the bot doesn't repeat itself like a machine.
const CHAT_FOLLOWUPS = {
  en: [
    'Is there anything else I can help you with? 😊',
    'Would you like to know about any of our other treatments?',
    'Can I help you with anything else?',
    'Is there anything else you’d like to know? 😊',
  ],
  ar: [
    'هل هناك أي شيء آخر يمكنني مساعدتك به؟ 😊',
    'هل ترغب بمعرفة المزيد عن خدماتنا الأخرى؟',
    'هل يمكنني مساعدتك في شيء آخر؟',
    'هل لديك أي سؤال آخر؟ 😊',
  ],
}

// Conversational replies. Multi-bubble entries are sent one after another, each with a
// short "typing" pause, so the exchange feels human rather than canned.
const CHAT_REPLY: Record<string, { en: string[]; ar: string[] }> = {
  greeting: {
    en: ['Hi there! 👋 How are you today?', "I'm the Verdi Clinic assistant 😊 How can I help — are you interested in any of our treatments?"],
    ar: ['أهلاً! 👋 كيف حالك اليوم؟', 'أنا مساعد مركز فيردي 😊 كيف يمكنني مساعدتك؟ هل تفكّر في أحد علاجاتنا؟'],
  },
  howareyou: {
    en: ["I'm doing great, thank you for asking! 😊", 'How can I help you today?'],
    ar: ['بخير والحمد لله، شكراً لسؤالك! 😊', 'كيف يمكنني مساعدتك اليوم؟'],
  },
  mood: {
    en: ["That's lovely to hear! 😊", 'How can I help you today? You can ask about our treatments, doctors, prices, hours or location.'],
    ar: ['سعداء بسماع ذلك! 😊', 'كيف يمكنني مساعدتك اليوم؟ يمكنك السؤال عن علاجاتنا، أطبائنا، الأسعار، ساعات العمل أو الموقع.'],
  },
  help: {
    en: ["Of course — I'm happy to help! 😊", 'You can ask me about our treatments (Botox, fillers, laser, Dermapen, threads, skin care, slimming), our doctors, prices, opening hours, or our location. What would you like to know?'],
    ar: ['بكل سرور — يسعدني مساعدتك! 😊', 'يمكنك سؤالي عن علاجاتنا (بوتوكس، فيلر، ليزر، ديرمابين، خيوط، العناية بالبشرة، التنحيف)، أطبائنا، الأسعار، ساعات العمل أو موقعنا. ماذا تودّ أن تعرف؟'],
  },
  thanks: {
    en: ["You're most welcome! 😊"],
    ar: ['العفو، يسعدنا ذلك! 😊'],
  },
  bye: {
    en: ["Thank you for chatting with us! We'd love to welcome you at Verdi Clinic. Take care 💚"],
    ar: ['شكراً لتواصلك معنا! يسعدنا استقبالك في مركز فيردي الطبي. اعتنِ بنفسك 💚'],
  },
  affirmGeneric: {
    en: ['Great! What would you like to know? You can ask about any of our treatments, our doctors, prices, hours or location. 😊'],
    ar: ['رائع! ماذا تودّ أن تعرف؟ يمكنك السؤال عن أي من علاجاتنا، أطبائنا، الأسعار، ساعات العمل أو الموقع. 😊'],
  },
  denyGeneric: {
    en: ["No problem at all! 😊 I'm here whenever you have a question."],
    ar: ['لا مشكلة على الإطلاق! 😊 أنا هنا متى ما كان لديك سؤال.'],
  },
  affirmMore: {
    en: ['Wonderful! What else would you like to know? 😊'],
    ar: ['رائع! ماذا أيضاً تودّ أن تعرف؟ 😊'],
  },
  closing: {
    en: ['Perfect 😊 You can always reach us on 4444 1393 or on WhatsApp. Have a lovely day! 💚'],
    ar: ['ممتاز 😊 يمكنك دائماً التواصل معنا على ٤٤٤٤ ١٣٩٣ أو عبر واتساب. نتمنى لك يوماً سعيداً! 💚'],
  },
  fallback: {
    en: ["I want to make sure I point you to the right thing 😊 You can ask me about our treatments (Botox, fillers, laser and more), our doctors, prices, opening hours or location."],
    ar: ['أودّ التأكد أنني أوجّهك بالشكل الصحيح 😊 يمكنك سؤالي عن علاجاتنا (بوتوكس، فيلر، ليزر والمزيد)، أطبائنا، الأسعار، ساعات العمل أو الموقع.'],
  },
}

// Classify a message: a precise service answer wins; otherwise light conversation; else
// a graceful fallback. Short words match whole-word; longer words match as substrings so
// Arabic prefixes (وال‑, بال‑) and English plurals still hit.
function classifyChat(input: string): { kind: string; intent?: ChatIntent } {
  const norm = input.toLowerCase().trim()
  const words = new Set(norm.split(/[\s,.!?؟،…'"]+/).filter(Boolean))
  const has = (k: string) => k.includes(' ') ? norm.includes(k) : (k.length <= 3 ? words.has(k) : norm.includes(k))
  const svc = CHAT_INTENTS.find(it => it.kw.some(has))
  if (svc) return { kind: 'service', intent: svc }
  const conv = CHAT_CONV.find(c => c.kw.some(has))
  if (conv) return { kind: conv.id }
  return { kind: 'fallback' }
}

// ─── CHAT ASSISTANT (pitch prototype) ─────────────────────────────────────────
type ChatMsg = { role: 'bot' | 'user'; text: string }

function ChatBubble({ m }: { m: ChatMsg }) {
  const bot = m.role === 'bot'
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
      className={`flex ${bot ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[82%] px-3.5 py-2.5 text-[13.5px] leading-relaxed rounded-2xl whitespace-pre-line ${
        bot ? 'bg-white text-[#23302B] border border-[#EAE5DB]' : 'bg-[#5B7A6B] text-white'}`}>
        {m.text}
      </div>
    </motion.div>
  )
}

function ChatTyping() {
  return (
    <div className="flex justify-start">
      <div className="bg-white border border-[#EAE5DB] rounded-2xl px-4 py-3 flex items-center gap-1.5">
        {[0, 1, 2].map(i => (
          <motion.span key={i} className="w-1.5 h-1.5 rounded-full bg-[#9AA89F]"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />
        ))}
      </div>
    </div>
  )
}

function ChatAssistant({ lang, rtl, displayFont }: { lang: 'en' | 'ar'; rtl: boolean; displayFont: string }) {
  const t = content[lang].chat
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const reduce = mounted ? !!prefersReduced : false
  const [open, setOpen]     = useState(false)
  const [msgs, setMsgs]     = useState<ChatMsg[]>([])
  const [input, setInput]   = useState('')
  const [typing, setTyping] = useState(false)
  const [nudge, setNudge]   = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const timers    = useRef<ReturnType<typeof setTimeout>[]>([])
  const ctx       = useRef<{ awaitingMore: boolean }>({ awaitingMore: false })
  const followIdx = useRef(0)
  const sending   = useRef(false)

  // Defer reduced-motion branching until after mount so the server and first client
  // render match — prevents a hydration mismatch on reduced-motion machines.
  useEffect(() => { setMounted(true) }, [])

  // Seed the greeting the first time the panel opens
  useEffect(() => {
    if (open && msgs.length === 0) setMsgs([{ role: 'bot', text: t.greeting }])
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the open conversation in the active language
  useEffect(() => {
    ctx.current.awaitingMore = false
    setMsgs(m => (m.length ? [{ role: 'bot', text: t.greeting }] : m))
  }, [lang]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-scroll to the newest message / typing indicator
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  // One-time attention nudge shortly after load
  useEffect(() => {
    const id = setTimeout(() => setNudge(true), 3200)
    const list = timers.current
    list.push(id)
    return () => list.forEach(clearTimeout)
  }, [])

  const wait = (ms: number) => new Promise<void>(res => { const id = setTimeout(res, ms); timers.current.push(id) })

  // Compose a (possibly multi-bubble) reply: light conversation layered over the FAQ.
  const getReply = (text: string): { bubbles: string[]; more: boolean } => {
    const c = classifyChat(text)
    const followUp = () => {
      const arr = CHAT_FOLLOWUPS[lang]
      const s = arr[followIdx.current % arr.length]; followIdx.current++; return s
    }
    // "yes" / "no" only carry meaning right after we offered more help
    if (ctx.current.awaitingMore && (c.kind === 'affirm' || c.kind === 'deny')) {
      return { bubbles: CHAT_REPLY[c.kind === 'affirm' ? 'affirmMore' : 'closing'][lang].slice(), more: false }
    }
    switch (c.kind) {
      case 'service':   return { bubbles: [`${c.intent![lang]} ${CHAT_CONTACT[lang]}`, followUp()], more: true }
      case 'thanks':    return { bubbles: [...CHAT_REPLY.thanks[lang], followUp()], more: true }
      case 'greeting':  return { bubbles: CHAT_REPLY.greeting[lang].slice(), more: false }
      case 'howareyou': return { bubbles: CHAT_REPLY.howareyou[lang].slice(), more: false }
      case 'mood':      return { bubbles: CHAT_REPLY.mood[lang].slice(), more: false }
      case 'help':      return { bubbles: CHAT_REPLY.help[lang].slice(), more: false }
      case 'bye':       return { bubbles: CHAT_REPLY.bye[lang].slice(), more: false }
      case 'affirm':    return { bubbles: CHAT_REPLY.affirmGeneric[lang].slice(), more: false }
      case 'deny':      return { bubbles: CHAT_REPLY.denyGeneric[lang].slice(), more: false }
      default:          return { bubbles: CHAT_REPLY.fallback[lang].slice(), more: false }
    }
  }

  const send = async (raw: string) => {
    const text = raw.trim()
    if (!text || sending.current) return
    sending.current = true
    setInput('')
    setMsgs(m => [...m, { role: 'user', text }])
    const { bubbles, more } = getReply(text)
    for (let i = 0; i < bubbles.length; i++) {
      setTyping(true)
      await wait(reduce ? 150 : i === 0 ? 600 : 750)
      setTyping(false)
      setMsgs(m => [...m, { role: 'bot', text: bubbles[i] }])
      if (i < bubbles.length - 1) await wait(reduce ? 50 : 200)
    }
    ctx.current.awaitingMore = more
    sending.current = false
  }

  const toggle = () => { setNudge(false); setOpen(o => !o) }

  return (
    <div className={`fixed bottom-5 z-[60] flex flex-col gap-3 ${rtl ? 'left-5 items-start' : 'right-5 items-end'}`}>
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div key="panel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            style={{ boxShadow: '0 24px 70px -18px rgba(35,48,43,0.5)', transformOrigin: rtl ? 'bottom left' : 'bottom right' }}
            className="w-[calc(100vw-2.5rem)] sm:w-[22rem] h-[30rem] max-h-[72vh] bg-[#FCFCFA] rounded-2xl overflow-hidden flex flex-col border border-[#E4DFD5]">
            {/* Header */}
            <div className="relative px-5 py-4 flex items-center gap-3 text-white shrink-0"
              style={{ background: 'linear-gradient(135deg, #5B7A6B, #4C6859)' }}>
              <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-white/25 shrink-0"><HijabiDoctor className="w-full h-full" /></div>
              <div className="min-w-0">
                <div className="text-[15px] font-semibold leading-tight" style={{ fontFamily: displayFont }}>{t.title}</div>
                <div className="text-[11px] text-white/70 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9FE0A6]" />{t.subtitle}
                </div>
              </div>
              <button onClick={() => setOpen(false)} data-hover aria-label="Close chat"
                className="ms-auto w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"><X size={16} /></button>
              <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#B0894F]/60 to-transparent" />
            </div>
            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ background: '#F6F4EF' }}>
              {msgs.map((m, i) => <ChatBubble key={i} m={m} />)}
              {typing && <ChatTyping />}
              {msgs.length <= 1 && !typing && (
                <div className="pt-1">
                  <div className="text-[11px] text-[#9AA89F] mb-2 px-1">{t.suggestionsLabel}</div>
                  <div className="flex flex-wrap gap-2">
                    {t.suggestions.map((s, i) => (
                      <button key={i} onClick={() => send(s)} data-hover
                        className="text-xs text-[#5B7A6B] bg-white border border-[#C3D2C9] hover:bg-[#EDF2EF] hover:border-[#5B7A6B]/50 px-3 py-1.5 rounded-full transition-colors text-start">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Input */}
            <form onSubmit={e => { e.preventDefault(); send(input) }}
              className="shrink-0 p-3 bg-[#FCFCFA] border-t border-[#E4DFD5] flex items-center gap-2">
              <input value={input} onChange={e => setInput(e.target.value)} placeholder={t.placeholder}
                className="flex-1 bg-[#F6F4EF] border border-[#E4DFD5] focus:border-[#5B7A6B]/50 rounded-full px-4 py-2.5 text-sm text-[#23302B] placeholder:text-[#9AA89F] outline-none transition-colors" />
              <button type="submit" data-hover aria-label={t.send} disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-[#5B7A6B] hover:bg-[#4C6859] disabled:opacity-40 text-white flex items-center justify-center transition-colors shrink-0">
                <Send size={16} className={rtl ? 'scale-x-[-1]' : ''} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Attention nudge */}
      <AnimatePresence>
        {nudge && !open && (
          <motion.button key="nudge" onClick={toggle} data-hover
            initial={{ opacity: 0, y: 8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.9 }}
            className="hidden sm:block bg-white border border-[#E4DFD5] rounded-2xl px-4 py-2.5 text-sm text-[#23302B] max-w-[14rem] text-start"
            style={{ boxShadow: '0 8px 24px -8px rgba(35,48,43,0.3)' }}>
            {t.nudge}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button onClick={toggle} data-hover aria-label={open ? 'Close chat' : t.launch}
        initial={reduce ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.5 }}
        whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
        className="relative w-16 h-16 rounded-full bg-[#5B7A6B] text-white flex items-center justify-center shrink-0"
        style={{ boxShadow: '0 12px 32px -8px rgba(35,48,43,0.55)' }}>
        {!open && !reduce && (
          <motion.span aria-hidden className="absolute inset-0 rounded-full border border-[#5B7A6B]"
            animate={{ opacity: [0.5, 0], scale: [1, 1.7] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }} />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {open
            ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={24} /></motion.span>
            : <motion.span key="doc" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}><HijabiDoctor className="w-full h-full" /></motion.span>}
        </AnimatePresence>
        <span className="absolute inset-0 rounded-full ring-1 ring-[#B0894F]/50 pointer-events-none" />
      </motion.button>
    </div>
  )
}

// ─── CHAT AVATAR — HIJABI DOCTOR ──────────────────────────────────────────────
// Friendly female-doctor-in-hijab avatar for the assistant, drawn in the brand
// palette (sage hijab, white coat, brass stethoscope) so it stays clear at any size.
function HijabiDoctor({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Verdi Clinic assistant">
      <defs><clipPath id={id}><circle cx="32" cy="32" r="32" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect width="64" height="64" fill="#EDF2EF" />
        {/* white coat shoulders */}
        <ellipse cx="32" cy="60" rx="27" ry="15" fill="#FCFCFA" />
        {/* hijab — drape behind, then crown, framing the face */}
        <ellipse cx="32" cy="31" rx="17" ry="20" fill="#4C6859" />
        <ellipse cx="32" cy="29" rx="17.5" ry="19" fill="#5B7A6B" />
        {/* neck */}
        <rect x="28.5" y="38" width="7" height="9" rx="3" fill="#E0A47E" />
        {/* face */}
        <ellipse cx="32" cy="30" rx="11" ry="13" fill="#EFC09A" />
        {/* brows */}
        <path d="M25.8 26 Q28.3 24.6 30.6 26" stroke="#6B4A33" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M33.4 26 Q35.7 24.6 38.2 26" stroke="#6B4A33" strokeWidth="1" fill="none" strokeLinecap="round" />
        {/* eyes */}
        <circle cx="28" cy="29.6" r="1.5" fill="#3A2A20" />
        <circle cx="36" cy="29.6" r="1.5" fill="#3A2A20" />
        {/* nose + smile */}
        <path d="M32 31 L31 33.6 L32.6 33.8" stroke="#D89B72" strokeWidth="0.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28.8 36.4 Q32 39.2 35.2 36.4" stroke="#B5654B" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* scrub V under the collar */}
        <path d="M24 47 L32 58 L40 47 Z" fill="#5B7A6B" />
        {/* white coat lapels */}
        <path d="M31 45.5 L23.5 49 L27 56 Z" fill="#FFFFFF" stroke="#E2E8E3" strokeWidth="0.5" />
        <path d="M33 45.5 L40.5 49 L37 56 Z" fill="#FFFFFF" stroke="#E2E8E3" strokeWidth="0.5" />
        {/* stethoscope (brass accent) */}
        <path d="M27 46 C25.5 54 31 57.5 34.5 56.5" stroke="#B0894F" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <circle cx="38" cy="53" r="2.1" fill="#B0894F" />
      </g>
    </svg>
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
              style={{ objectPosition: doc.pos }}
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
  // Track the raw number and format on every render, so the digits always match the
  // current language (rtl) even after the user toggles EN/AR once the count-up has run.
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setN(value); return }
    const controls = animate(0, value, {
      duration: 1.5, ease: [0.22, 0.61, 0.36, 1],
      onUpdate: v => setN(v),
    })
    return () => controls.stop()
  }, [inView, value, reduce])
  return (
    <div ref={ref} className="text-4xl md:text-5xl font-medium text-[#5B7A6B] mb-2 leading-none tabular-nums"
      style={{ fontFamily: font }}>
      {fmt(n)}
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

      {/* ── Scroll progress hairline ── */}
      <motion.div aria-hidden
        className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-gradient-to-r from-[#B0894F] via-[#D4BC93] to-[#B0894F]"
        style={{ scaleX: scrollYProgress, transformOrigin: rtl ? 'right' : 'left' }} />

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 inset-x-0 z-40 px-6 md:px-16 border-b transition-all duration-300 ${scrolled ? 'py-0.5 border-[#E4DFD5] shadow-[0_6px_28px_-14px_rgba(35,48,43,.28)]' : 'py-1 border-[#E4DFD5]/50'}`}
        style={gradStyle('#F6F4EF, #F2EEE8, #EDF2EF, #F6F4EF', 24)}>
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between gap-6">
        <a href="#" className="shrink-0">
          <img src="/images/verdi-logo.png" alt="Verdi Clinic Medical Center"
            className={`w-auto transition-all duration-300 ${scrolled ? 'h-12' : 'h-16'}`} />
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
        </div>
      </nav>

      {/* ── HERO ── */}
      <section ref={heroRef} onMouseMove={onHeroMove}
        className="relative min-h-[78vh] md:min-h-screen flex items-end pb-24 md:pb-28 px-6 md:px-16 pt-24 overflow-hidden bg-[#1A2420]">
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
              <span className={`font-semibold text-[#D4BC93] uppercase ${rtl ? 'text-sm tracking-[0.04em]' : 'text-[10px] md:text-xs tracking-[0.06em] md:tracking-[0.16em]'}`}>{t.hero.eyebrow}</span>
            </div>
            {/* Headline — CSS reveal on wrapper, cursor parallax on the inner h1 */}
            <div className="hero-rise" style={{ animationDelay: '0.28s' }}>
              <h1 className={`font-medium text-white mb-7 whitespace-pre-line will-change-transform ${rtl ? 'text-[3rem] md:text-[5.5rem] leading-[1.3]' : 'text-[2.6rem] md:text-[4.5rem] leading-[1.07] tracking-[-0.018em]'}`}
                style={{ fontFamily: displayFont, transform: `translate(${px}px, ${py}px)`, transition: 'transform 0.4s cubic-bezier(.25,.46,.45,.94)' }}>
                {t.hero.headline}
              </h1>
            </div>
            <p className={`hero-rise text-white/55 mb-10 max-w-lg ${rtl ? 'text-xl leading-loose' : 'text-lg leading-relaxed'}`} style={{ animationDelay: '0.41s' }}>{t.hero.sub}</p>
            <div className="hero-rise flex flex-wrap items-center gap-4" style={{ animationDelay: '0.54s' }}>
              <Magnetic>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#22C55E] text-white font-semibold text-base px-8 py-4 rounded-full transition-colors duration-200 shadow-lg shadow-[#25D366]/20">
                  <MessageCircle size={18} />{t.hero.cta}
                </a>
              </Magnetic>
              <Magnetic>
                <a href="tel:+97444441393"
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
                <span className="text-xs text-white/35 leading-snug">Google Reviews<br />Verdi Clinic Medical Center</span>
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
                    {svc.video && (
                      <button onClick={() => setModal(svc.video)}
                        className="flex items-center gap-2.5 text-sm font-semibold text-[#5B7A6B] hover:text-[#4C6859] transition-colors relative group/btn">
                        <span className="w-8 h-8 rounded-full border border-[#C3D2C9] flex items-center justify-center group-hover/btn:border-[#5B7A6B] group-hover/btn:bg-[#EDF2EF] transition-all duration-200">
                          <Play size={11} className="translate-x-px text-[#5B7A6B]" />
                        </span>
                        {t.services.watch}
                      </button>
                    )}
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
            {/* About us */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-white mb-5" style={{ fontFamily: displayFont }}>{t.footer.about}</h3>
              <img src="/images/verdi-logo.png" alt="Verdi Clinic Medical Center"
                className="h-20 w-auto mb-5" />
              <p className="text-base text-white leading-relaxed max-w-xs">{t.footer.aboutText}</p>
            </div>
            {/* Contact us */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-white mb-5" style={{ fontFamily: displayFont }}>{t.footer.contactHead}</h3>
              <div className="space-y-3.5 text-base">
                <div className="flex items-start gap-3 text-white whitespace-pre-line"><MapPin size={17} className="text-[#B0894F] mt-1 shrink-0" />{t.footer.address}</div>
                <div className="flex items-center gap-3 text-white"><Phone  size={17} className="text-[#B0894F] shrink-0" />{t.footer.phone}</div>
                <div className="flex items-center gap-3 text-white"><Clock  size={17} className="text-[#B0894F] shrink-0" />{t.footer.hours}</div>
              </div>
            </div>
            {/* Our Services */}
            <div className="text-base text-white">
              <h3 className="text-xl md:text-2xl font-medium text-white mb-5" style={{ fontFamily: displayFont }}>{t.footer.col}</h3>
              <div className="space-y-3">
                {t.footer.services.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 hover:text-white/70 transition-colors duration-150">
                    <ChevronRight size={14} className="text-[#B0894F] shrink-0" />{s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Find us — branch maps */}
          <div className="py-10 border-t border-white/[0.06]">
            <div className="flex items-center gap-3 mb-6">
              <MapPin size={16} className="text-[#B0894F] shrink-0" />
              <h3 className="text-sm font-semibold tracking-[0.12em] text-white/80 uppercase" style={rtl ? { letterSpacing: 0 } : undefined}>{t.footer.findUs}</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { label: t.footer.branchA, q: 'Verdi Clinic Medical Center Al Luqta Doha Qatar' },
                { label: t.footer.branchB, q: 'Verdi Clinic Medical Center Al Messila Doha Qatar' },
              ].map((b, i) => (
                <div key={i} className="rounded-xl overflow-hidden border border-white/[0.08] bg-white/[0.03]">
                  <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/[0.06]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B0894F] shrink-0" />
                    <span className="text-sm font-medium text-white/85">{b.label}</span>
                  </div>
                  <iframe
                    title={b.label}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(b.q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-44 md:h-52 block"
                    style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) saturate(0.6) brightness(0.95) contrast(0.92)' }}
                    loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                </div>
              ))}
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

      {/* ── CHAT ASSISTANT ── */}
      <ChatAssistant lang={lang} rtl={rtl} displayFont={displayFont} />
    </div>
  )
}
