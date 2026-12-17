'use client'

import { createContext, useContext, useState, useEffect, useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import Link from 'next/link'
import NextImage, { type ImageProps, type StaticImageData } from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import javianaPhoto from '@/assets/javiana-photo.jpg'
import heroVideoPoster from '@/assets/javiana-working-poster.jpg'
import physaflowCover from '@/assets/physaflow-case-cover.png'
import physaflowTypography from '@/assets/physaflow-case-typography.png'
import physaflowColors from '@/assets/physaflow-case-colors.png'
import physaflowGrid from '@/assets/physaflow-case-grid.png'
import physaflowBrief from '@/assets/physaflow-case-brief.png'
import physaflowTerminology from '@/assets/physaflow-case-terminology.png'
import physaflowInspiration from '@/assets/physaflow-case-inspiration.png'
import physaflowInterview from '@/assets/physaflow-case-interview.png'
import physaflowResearch from '@/assets/physaflow-case-research.png'
import physaflowDocumentation1 from '@/assets/physaflow-case-documentation-1.png'
import physaflowDocumentation2 from '@/assets/physaflow-case-documentation-2.png'
import physaflowDocumentation3 from '@/assets/physaflow-case-documentation-3.png'
import physaflowDocumentation4 from '@/assets/physaflow-case-documentation-4.png'
import physaflowDocumentation5 from '@/assets/physaflow-case-documentation-5.png'
import physaflowDocumentation6 from '@/assets/physaflow-case-documentation-6.png'
import physaflowComponents from '@/assets/physaflow-case-components.png'
import physaflowFields from '@/assets/physaflow-case-fields.png'
import physaflowUxWriting from '@/assets/physaflow-case-ux-writing.png'
import physaflowCompleteFlow from '@/assets/physaflow-case-complete-flow.png'
import littleCottonCover from '@/assets/little-cotton-case-cover.png'
import littleCottonFoundations from '@/assets/little-cotton-case-foundations.png'
import littleCottonSystem from '@/assets/little-cotton-case-system.png'
import littleCottonFlow from '@/assets/little-cotton-case-flow.png'
import littleCottonWireframes from '@/assets/little-cotton-case-wireframes.png'
import specialtyDesignSystems from '@/assets/specialty-design-systems.jpg'
import specialtyEcommerce from '@/assets/specialty-ecommerce.jpg'
import specialtyBranding from '@/assets/specialty-branding.jpg'
import figmaLogo from '@/assets/tools/figma.png'
import figmaMakeLogo from '@/assets/tools/figma-make.png'
import figjamLogo from '@/assets/tools/figjam.png'
import lovableLogo from '@/assets/tools/lovable.png'
import framerLogo from '@/assets/tools/framer.png'
import canvaLogo from '@/assets/tools/canva.png'
import trelloLogo from '@/assets/tools/trello.png'
import claudeLogo from '@/assets/tools/claude.png'
import chatgptLogo from '@/assets/tools/chatgpt.png'
import { motion, useInView, AnimatePresence } from 'framer-motion'

type Language = 'es' | 'en'
const LanguageContext = createContext<Language>('es')

// The Payload loader resizes CMS uploads, not the portfolio's bundled assets.
function Image(props: ImageProps) {
  return <NextImage {...props} unoptimized />
}

const translate = (language: Language) => (es: string, en: string) =>
  language === 'es' ? es : en

const CV_FILES: Record<Language, string> = {
  es: 'Javiana-Altuve-CV-ES.pdf',
  en: 'Javiana-Altuve-CV-EN.pdf',
}

const NAV_LINKS = [
  { es: 'Inicio', en: 'Home', href: '/' },
  { es: 'Trabajos', en: 'Work', href: '/trabajos' },
  { es: 'Sobre Mí', en: 'About', href: '/#sobre' },
  { es: 'Contacto', en: 'Contact', href: '/contacto' },
]
const MotionLink = motion.create(Link)

const PROJECTS: {
  id: string; title: string; tags: string[]; year: string; desc: Record<Language, string>
  img: string; localImg?: StaticImageData; link?: string; siteLink?: string
}[] = [
  {
    id: '01',
    title: 'Physaflow',
    tags: ['SaaS', 'Dashboard', 'B2B'],
    year: '2026',
    desc: {
      es: 'Calculadora de capacidad ociosa para data centers. El usuario ingresa 3 datos —tamaño de instalación, utilización actual y tipo de enfriamiento— y obtiene en menos de 3 minutos una estimación instantánea de la capacidad varada y su costo anual potencial.',
      en: 'A stranded capacity calculator for data centers. Users enter three inputs—facility size, current utilization, and cooling type—to estimate stranded capacity and its potential annual cost in under three minutes.',
    },
    img: '',
    localImg: physaflowCover,
    link: 'https://physaflowcalculator.lovable.app',
    siteLink: 'https://physaflowcalculator.lovable.app',
  },
  {
    id: '02',
    title: 'Little Cotton Dreams',
    tags: ['E-commerce', 'Wireframes', 'Conversión'],
    year: '2024',
    desc: {
      es: 'Landing page de alta conversión para marca de ropa infantil. Arquitectura centrada en el usuario con diseño emocional que conecta con los padres —navegación simplificada, CTAs estratégicos y flujo de checkout de 3 pasos para reducir el abandono de carrito.',
      en: 'A conversion-focused landing page for a children’s clothing brand. The design connects with parents and reduces cart abandonment through simple navigation, well-placed calls to action, and a streamlined checkout.',
    },
    img: '',
    localImg: littleCottonCover,
    siteLink: 'https://littlecottondreams.lovable.app',
  },
]

const STACK = [
  { name: 'Figma', logo: figmaLogo },
  { name: 'Figma Make', logo: figmaMakeLogo },
  { name: 'FigJam', logo: figjamLogo },
  { name: 'Lovable', logo: lovableLogo },
  { name: 'Framer', logo: framerLogo },
  { name: 'Canva', logo: canvaLogo },
  { name: 'Trello', logo: trelloLogo },
  { name: 'Claude', logo: claudeLogo },
  { name: 'ChatGPT', logo: chatgptLogo },
]
const CONTACT_EMAIL = 'javianaaltuve3@gmail.com'

const SPECIALTIES = [
  {
    image: specialtyDesignSystems,
    es: {
      title: 'Sistemas de diseño',
      description: 'Bibliotecas de componentes y tokens reutilizables que aceleran el desarrollo y garantizan consistencia visual en cada pantalla.',
      alt: 'Sistema de diseño de PhysaFlow: paleta, tipografía, estados de formulario y módulo de calculadora.',
    },
    en: {
      title: 'Design Systems',
      description: 'Reusable component libraries and design tokens that speed up development and keep every screen visually consistent.',
      alt: 'PhysaFlow design system showing colors, typography, form states, and the calculator module.',
    },
  },
  {
    image: specialtyEcommerce,
    es: {
      title: 'E-commerce & Landing Pages',
      description: 'Experiencias de compra intuitivas y atractivas, diseñadas para guiar al usuario y convertir visitas en ventas reales.',
      alt: 'Sistema de Little Cotton Dreams con tarjetas de producto, controles de compra y una vista de la tienda.',
    },
    en: {
      title: 'E-commerce & Landing Pages',
      description: 'Intuitive, engaging shopping experiences designed to guide users and turn visits into sales.',
      alt: 'Little Cotton Dreams design system showing product cards, purchase controls, and a storefront preview.',
    },
  },
  {
    image: specialtyBranding,
    es: {
      title: 'Identidad Visual & Branding',
      description: 'Creación de logotipos memorables y sistemas gráficos versátiles, optimizados tanto para empaques físicos como para canales digitales de venta.',
      alt: 'Identidad de Lukavicius: variantes del logotipo, empaques y vista de la tienda en un marketplace.',
    },
    en: {
      title: 'Visual Identity & Branding',
      description: 'Memorable logos and versatile visual systems designed for both physical packaging and digital sales channels.',
      alt: 'Lukavicius brand identity showing logo variations, packaging, and a marketplace storefront.',
    },
  },
]

function ToolIcon({ name }: { name: string }) {
  const iconClass = 'h-5 w-5 shrink-0'

  if (name === 'Figma') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="currentColor">
        <path d="M8 2a4 4 0 0 0 0 8h4V2H8Zm0 10a4 4 0 1 0 4 4v-4H8Zm6-10v8h2a4 4 0 0 0 0-8h-2Zm0 10v4a4 4 0 1 0 0-4Z" />
      </svg>
    )
  }

  if (name === 'Figma Make') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="none">
        <path d="M6.5 3a3 3 0 0 0 0 6h3V3h-3Zm0 7.5a3 3 0 1 0 3 3v-3h-3Zm4.5-7.5v6h1.5a3 3 0 0 0 0-6H11Zm0 7.5v3a3 3 0 1 0 0-3Z" fill="currentColor" opacity=".75" />
        <path d="m18 12 .8 2.2L21 15l-2.2.8L18 18l-.8-2.2L15 15l2.2-.8L18 12Zm-3.2 5.3.45 1.25 1.25.45-1.25.45-.45 1.25-.45-1.25L13.1 19l1.25-.45.45-1.25Z" fill="currentColor" />
      </svg>
    )
  }

  if (name === 'FigJam') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3.1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'Lovable') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="currentColor">
        <path d="M12 21s-8.2-4.9-8.2-11.1A4.9 4.9 0 0 1 12 6.3a4.9 4.9 0 0 1 8.2 3.6C20.2 16.1 12 21 12 21Z" />
      </svg>
    )
  }

  if (name === 'Framer') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="currentColor">
        <path d="M5 3h14v6H12l7 6h-7v6l-7-6V3Zm7 6H5l7 6V9Z" />
      </svg>
    )
  }

  if (name === 'Canva') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17.8 7.2A7 7 0 1 0 18 16.5" strokeLinecap="round" />
        <path d="M15.5 8.4a4.5 4.5 0 1 0 .2 7.4" strokeLinecap="round" opacity=".55" />
      </svg>
    )
  }

  if (name === 'Trello') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <rect x="6.5" y="6.5" width="4" height="10" rx="1" fill="currentColor" stroke="none" />
        <rect x="13.5" y="6.5" width="4" height="7" rx="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'Claude') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3 5.3 18.7" />
        <path d="m8.7 3.2 6.6 17.6M20.8 8.7 3.2 15.3M15.3 3.2 8.7 20.8M3.2 8.7l17.6 6.6" opacity=".6" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 3.2a4.2 4.2 0 0 1 7.1 3 4.2 4.2 0 0 1 1.1 7.9 4.2 4.2 0 0 1-5.9 5.7A4.2 4.2 0 0 1 7.2 17a4.2 4.2 0 0 1-1.1-7.9A4.2 4.2 0 0 1 12 3.2Z" />
      <path d="m8.2 8.7 7.6 4.4M15.8 8.7 8.2 13.1M12 5.8v12.4" />
    </svg>
  )
}

function ToolMark({ tool }: { tool: (typeof STACK)[number] }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <li className="flex w-24 shrink-0 flex-col items-center gap-3 text-center text-sm text-[var(--color-ink)]">
      {imageFailed ? (
        <span className="grid size-14 place-items-center text-[var(--color-accent-ink)]"><ToolIcon name={tool.name} /></span>
      ) : (
        <Image src={tool.logo} alt="" width={96} height={96} className="block size-14 object-contain" onError={() => setImageFailed(true)} />
      )}
      <span>{tool.name}</span>
    </li>
  )
}

function ToolsCarousel({ language }: { language: Language }) {
  const t = translate(language)
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-5xl">
      <h2 id={headingId} className="mb-5 text-label uppercase text-[var(--color-muted-ink)]">{t('Herramientas', 'Tools')}</h2>
      <div
        tabIndex={0}
        role="group"
        aria-labelledby={headingId}
        className="group/tools max-w-5xl overflow-hidden border-y border-[var(--color-border)] py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-light)]"
      >
        <div className="motion-safe:mask-[linear-gradient(to_right,transparent,black_18px,black_calc(100%_-_18px),transparent)]">
          <div
            className="flex w-max motion-safe:animate-[tool-rail_36s_linear_infinite] group-hover/tools:[animation-play-state:paused] group-focus-visible/tools:[animation-play-state:paused] motion-reduce:w-full"
          >
            {[false, true].map(copy => (
              <ul
                key={String(copy)}
                aria-hidden={copy || undefined}
                className={`flex shrink-0 gap-6 pr-6 ${copy ? 'motion-reduce:hidden' : 'motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:pr-0'}`}
              >
                {STACK.map(tool => <ToolMark key={tool.name} tool={tool} />)}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function useInViewOnce(margin = '-60px') {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: margin as any })
  return { ref, inView }
}

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInViewOnce()
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function LittleCottonCaseStudy({ language }: { language: Language }) {
  const t = translate(language)
  const imageClass = 'block h-auto w-full'

  return (
    <div id="little-cotton-overview" className="scroll-mt-20 border-t border-[var(--color-border)] bg-[var(--color-ground)]">
      <div className="grid border-b border-[var(--color-border)] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col justify-center p-6 md:p-12 lg:p-16">
          <span className="mb-5 text-label uppercase text-[var(--color-accent-ink)]">
            {t('Identidad y concepto', 'Identity and concept')}
          </span>
          <h4 className="max-w-xl text-project text-[var(--color-ink)]">
            Little Cotton Dreams
          </h4>
          <p className="mt-7 max-w-xl text-copy text-[var(--color-ink-soft)]">
            {t('Identidad de marca y tienda online para ropa de bebé. Logo vectorial en Figma y e-commerce responsive, del concepto al checkout.', 'Brand identity and online store for baby clothes. A vector logo designed in Figma and a responsive e-commerce experience, from concept to checkout.')}
          </p>
          <div className="mt-9 flex flex-wrap gap-2">
            {['Branding', 'UX/UI', 'E-commerce', 'Responsive'].map(tag => (
              <span key={tag} className="border border-[var(--color-border)] px-3 py-1.5 text-label uppercase text-[var(--color-muted-ink)]">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center bg-[var(--color-panel)] p-5 md:p-10">
          <Image src={littleCottonCover} alt={t('Portada del proyecto Little Cotton Dreams', 'Little Cotton Dreams project cover')} className={imageClass} />
        </div>
      </div>

      <div className="grid border-b border-[var(--color-border)] lg:grid-cols-[0.7fr_1.3fr]">
        <div className="p-6 md:p-12 lg:p-16">
          <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Fundamentos', 'Foundations')}</span>
          <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('Fundamentos del proyecto', 'Project foundations')}</h4>
          <p className="mt-5 max-w-lg text-copy text-[var(--color-ink-soft)]">
            {t('Con estos fundamentos definidos, el siguiente paso fue investigar cómo compran hoy los usuarios y qué hace bien la competencia.', 'With the foundations in place, I researched how customers shop today and what competing stores do well.')}
          </p>
        </div>
        <div className="border-t border-[var(--color-border)] bg-[var(--color-panel)] p-4 md:p-8 lg:border-l lg:border-t-0">
          <Image src={littleCottonFoundations} alt={t('Proyecto, objetivo, problema y solución de Little Cotton Dreams', 'Little Cotton Dreams project overview, goal, problem, and solution')} className={imageClass} />
        </div>
      </div>

      <div className="grid border-b border-[var(--color-border)] lg:grid-cols-[1.25fr_0.75fr]">
        <div className="order-2 border-t border-[var(--color-border)] bg-[var(--color-panel)] p-4 md:p-8 lg:order-1 lg:border-r lg:border-t-0">
          <Image src={littleCottonSystem} alt={t('Colores, tipografía y espaciado del sistema de diseño', 'Design system colors, typography, and spacing')} className={imageClass} />
        </div>
        <div className="order-1 p-6 md:p-12 lg:order-2 lg:p-16">
          <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Sistema visual', 'Visual system')}</span>
          <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('Un sistema antes que pantallas', 'A system before screens')}</h4>
          <p className="mt-5 max-w-lg text-copy text-[var(--color-ink-soft)]">
            {t('Antes de diseñar las pantallas, definí colores, tipografía y espaciado. Con esa base construí los componentes para mantener una experiencia coherente desde el inicio hasta la factura.', 'Before designing the screens, I defined the colors, typography, and spacing. I used those foundations to build components that keep the experience consistent from the homepage through to the invoice.')}
          </p>
        </div>
      </div>

      <div className="border-b border-[var(--color-border)] px-6 py-14 md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <span className="text-label uppercase text-[var(--color-accent-ink)]">User persona</span>
            <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('Conocer a Valentina', 'Meet Valentina')}</h4>
          </div>
          <div>
            <p className="text-intro text-[var(--color-ink-soft)]">
              {t('Para diseñar la tienda necesitaba saber para quién la hacía. Así nació Valentina Torres, una mamá de 24 años en Lima que trabaja medio tiempo y compra ropa para su bebé desde el celular.', 'I needed to know who I was designing the store for. That led to Valentina Torres, a 24-year-old mother in Lima who works part-time and shops for baby clothes on her phone.')}
            </p>
            <p className="mt-5 text-copy text-[var(--color-ink-soft)]">
              {t('Quiere que su bebé esté cómodo y lindo, pero no sabe qué talla comprar. Le frustran los precios poco claros y le da desconfianza comprar sin ver la tela. Descubre la marca en Instagram, entra a la tienda y finaliza por WhatsApp.', 'She wants her baby to be comfortable and look cute, but she is unsure which size to buy. Unclear prices frustrate her, and she hesitates to buy without seeing the fabric. She discovers the brand on Instagram, visits the store, and completes the purchase through WhatsApp.')}
            </p>
            <div className="mt-8 grid gap-px border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2">
              {[
                ['Guía de tallas visible', 'Easy-to-find size guide'],
                ['Precios claros', 'Clear pricing'],
                ['Avisos de stock', 'Stock notifications'],
                ['WhatsApp siempre accesible', 'WhatsApp always within reach'],
              ].map(([es, en]) => (
                <div key={es} className="bg-[var(--color-surface)] p-4 text-copy text-[var(--color-ink-soft)]">
                  {t(es, en)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div id="little-cotton-conversion" className="scroll-mt-20 grid border-b border-[var(--color-border)] lg:grid-cols-[0.72fr_1.28fr]">
        <div className="p-6 md:p-12 lg:p-16">
          <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Flujo de compra', 'Purchase flow')}</span>
          <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('De descubrir a confirmar', 'From discovery to confirmation')}</h4>
          <p className="mt-5 max-w-lg text-copy text-[var(--color-ink-soft)]">
            {t('Diseñé la tienda para que Valentina pase de descubrir la marca a tener su pedido confirmado en menos de dos minutos, resolviendo en cada paso sus dudas sobre talla, precio, disponibilidad y confianza.', 'I designed the store so Valentina could discover the brand and confirm her order in under two minutes, with clear answers about size, price, availability, and what to expect from her purchase.')}
          </p>
        </div>
        <div className="border-t border-[var(--color-border)] bg-[var(--color-panel)] p-4 md:p-8 lg:border-l lg:border-t-0">
          <Image src={littleCottonFlow} alt={t('Flujo de compra desde Instagram hasta la factura', 'Purchase flow from Instagram to the invoice')} className={imageClass} />
        </div>
      </div>

      <div id="little-cotton-mobile" className="scroll-mt-20 grid border-b border-[var(--color-border)] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="order-2 flex items-center justify-center border-t border-[var(--color-border)] bg-[var(--color-panel)] p-5 md:p-10 lg:order-1 lg:border-r lg:border-t-0">
          <Image src={littleCottonWireframes} alt={t('Wireframes móvil y escritorio de la tienda', 'Mobile and desktop store wireframes')} className="block h-auto max-h-[48rem] max-w-full" />
        </div>
        <div className="order-1 p-6 md:p-12 lg:order-2 lg:p-16">
          <span className="text-label uppercase text-[var(--color-accent-ink)]">Wireframes</span>
          <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('Estructura antes del detalle', 'Structure before detail')}</h4>
          <p className="mt-5 max-w-lg text-copy text-[var(--color-ink-soft)]">
            {t('Antes del diseño visual, dibujé la estructura para decidir qué ve primero el usuario: la marca, el contacto, las categorías y los productos con su precio y disponibilidad. Lo resolví en móvil y escritorio porque cada formato se usa de manera distinta.', 'Before working on the visuals, I sketched the layout to decide what users should see first: the brand, contact options, categories, and products with prices and availability. I designed for both mobile and desktop because people shop differently on each.')}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-8 bg-[linear-gradient(135deg,var(--color-panel),var(--color-accent-dim))] px-6 py-12 md:flex-row md:items-center md:px-12 lg:px-16">
        <div>
          <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Producto final', 'Final product')}</span>
          <h4 className="mt-3 text-case-heading text-[var(--color-ink)]">{t('Explora la tienda funcionando', 'Explore the live store')}</h4>
        </div>
        <motion.a
          href="https://littlecottondreams.lovable.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[var(--color-accent)] px-6 py-3.5 text-action uppercase text-[var(--color-on-accent)]"
          whileHover={{ scale: 1.03, backgroundColor: 'var(--color-accent-light)' }}
          whileTap={{ scale: 0.97 }}
        >
          {t('Visitar Little Cotton Dreams', 'Visit Little Cotton Dreams')} <span aria-hidden="true">↗</span>
        </motion.a>
      </div>
    </div>
  )
}

function PhysaflowCaseStudy({ language, prototypeUrl }: { language: Language; prototypeUrl?: string }) {
  const t = translate(language)
  const imageClass = 'block h-auto w-full'

  const researchItems = [
    {
      image: physaflowBrief,
      label: t('Brief y alcance', 'Brief and scope'),
      alt: t('Descripción del proyecto, desafío y entregables de PhysaFlow', 'PhysaFlow project overview, challenge, and deliverables'),
    },
    {
      image: physaflowTerminology,
      label: t('Terminología', 'Terminology'),
      alt: t('Definición de conceptos técnicos utilizados en PhysaFlow', 'Technical terminology used in PhysaFlow'),
    },
    {
      image: physaflowInspiration,
      label: t('Benchmark visual', 'Visual benchmarking'),
      alt: t('Referencias de calculadoras y visualizaciones analizadas', 'Calculator and data visualization references reviewed'),
    },
    {
      image: physaflowInterview,
      label: t('Entrevista cualitativa', 'Qualitative interview'),
      alt: t('Guion de entrevista para operadores de data centers', 'Interview script for data center operators'),
    },
    {
      image: physaflowResearch,
      label: 'Desk research',
      alt: t('Documentación de investigación de escritorio para PhysaFlow', 'PhysaFlow desk research documentation'),
    },
  ]

  const documentationItems = [
    { image: physaflowDocumentation1, label: 'User personas', alt: t('Personas primaria y secundaria de PhysaFlow', 'Primary and secondary PhysaFlow personas') },
    { image: physaflowDocumentation2, label: t('Jerarquía y journey', 'User hierarchy and journey'), alt: t('Jerarquía de usuarios y resumen del user journey', 'User hierarchy and journey overview') },
    { image: physaflowDocumentation3, label: 'Journey map', alt: t('Journey map, pain points y oportunidades de mejora', 'Journey map, pain points, and opportunities for improvement') },
    { image: physaflowDocumentation4, label: 'User flow', alt: t('Diagrama del flujo de usuario de PhysaFlow', 'PhysaFlow user flow diagram') },
    { image: physaflowDocumentation5, label: t('Análisis de descubrimiento', 'Discovery analysis'), alt: t('Notas del flujo y análisis profundo de descubrimiento', 'User flow notes and in-depth discovery analysis') },
    { image: physaflowDocumentation6, label: t('Principios de diseño', 'Design principles'), alt: t('Riesgos y principios de diseño derivados de la investigación', 'Risks and design principles identified through research') },
  ]

  return (
    <div id="physaflow-overview" className="scroll-mt-20 border-t border-[var(--color-border)] bg-[var(--color-ground)]">
      <div className="grid border-b border-[var(--color-border)] lg:grid-cols-[0.72fr_1.28fr]">
        <div className="flex flex-col justify-center p-6 md:p-12 lg:p-16">
          <span className="mb-5 text-label uppercase text-[var(--color-accent-ink)]">{t('Presentación', 'Overview')}</span>
          <h4 className="text-project text-[var(--color-ink)]">
            PhysaFlow
          </h4>
          <p className="mt-7 max-w-xl text-copy text-[var(--color-ink-soft)]">
            {t('Calculadora de capacidad ociosa para data centers. Convierte tres datos esenciales en una estimación inmediata de capacidad desaprovechada y su impacto financiero anual.', 'A stranded capacity calculator for data centers. It turns three inputs into an immediate estimate of unused capacity and its annual financial impact.')}
          </p>
          <div className="mt-9 flex flex-wrap gap-2">
            {['B2B SaaS', 'Data centers', 'UX Research', 'Dashboard'].map(tag => (
              <span key={tag} className="border border-[var(--color-border)] px-3 py-1.5 text-label uppercase text-[var(--color-muted-ink)]">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center bg-[var(--color-panel)]">
          <Image src={physaflowCover} alt={t('Portada de PhysaFlow y formulario de la calculadora', 'PhysaFlow cover and calculator form')} className={imageClass} />
        </div>
      </div>

      <div className="border-b border-[var(--color-border)] px-6 py-14 md:px-12 md:py-20 lg:px-16">
        <div className="mb-10 max-w-3xl">
          <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Sistema visual', 'Visual system')}</span>
          <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('El sistema visual', 'The visual system')}</h4>
          <p className="mt-5 text-copy text-[var(--color-ink-soft)]">
            {t('Definí tipografía, color y retícula antes de diseñar las pantallas. Esta base mantiene clara la información técnica y garantiza consistencia entre escritorio y móvil.', 'I set the typography, colors, and grid before designing the screens. These foundations keep technical information legible and the experience consistent across desktop and mobile.')}
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <figure className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)]">
            <Image src={physaflowTypography} alt={t('Escala tipográfica Inter de PhysaFlow', 'PhysaFlow’s Inter type scale')} className={imageClass} />
            <figcaption className="border-t border-[var(--color-border)] px-4 py-3 text-secondary text-[var(--color-ink-soft)]">{t('Tipografía · Inter', 'Typography · Inter')}</figcaption>
          </figure>
          <figure className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)]">
            <Image src={physaflowColors} alt={t('Paleta de colores base, soporte y escala de grises', 'Primary and supporting colors and grayscale palette')} className={imageClass} />
            <figcaption className="border-t border-[var(--color-border)] px-4 py-3 text-secondary text-[var(--color-ink-soft)]">{t('Color · Forest green y gold', 'Color · Forest green and gold')}</figcaption>
          </figure>
          <figure className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)] lg:col-span-2">
            <Image src={physaflowGrid} alt={t('Retículas responsive para escritorio y móvil', 'Responsive grids for desktop and mobile')} className={imageClass} />
            <figcaption className="border-t border-[var(--color-border)] px-4 py-3 text-secondary text-[var(--color-ink-soft)]">{t('Retícula · Desktop 1440 px y mobile 375 px', 'Grid · Desktop 1440 px and mobile 375 px')}</figcaption>
          </figure>
        </div>
      </div>

      <div id="physaflow-b2b" className="scroll-mt-20 px-6 py-14 md:px-12 md:py-20 lg:px-16">
        <div className="mb-10 grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <div>
            <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Research y documentación', 'Research and documentation')}</span>
            <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('Entender y documentar antes de diseñar', 'Research and document before designing')}</h4>
          </div>
          <p className="text-copy text-[var(--color-ink-soft)]">
            {t('La investigación y la documentación reúnen el desafío, el lenguaje técnico, los referentes, las entrevistas, las personas, los journeys y los principios de diseño. Todo forma una secuencia continua que transforma hallazgos en decisiones.', 'The research brings together the project challenge, technical terminology, references, interviews, personas, journeys, and design principles. The documentation shows how those findings informed design decisions.')}
          </p>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-2">
          {[...researchItems, ...documentationItems].map((item, index, items) => (
            <motion.figure
              key={item.image.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className={`overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)] ${index === items.length - 1 ? 'md:col-span-2 md:mx-auto md:max-w-3xl' : ''}`}
            >
              <div className="border-b border-[var(--color-border)] px-4 py-2.5 text-label uppercase text-[var(--color-ink-soft)]">
                {item.label}
              </div>
              <Image src={item.image} alt={item.alt} className={imageClass} />
            </motion.figure>
          ))}
        </div>
      </div>

      <div id="physaflow-dashboard" className="scroll-mt-20 border-t border-[var(--color-border)] px-6 py-14 md:px-12 md:py-20 lg:px-16">
        <div className="mb-10 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Sistema de componentes', 'Component system')}</span>
            <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('Estados que se entienden', 'States that are easy to understand')}</h4>
          </div>
          <p className="text-copy text-[var(--color-ink-soft)]">
            {t('Documenté iconos, selectores, campos y botones en sus estados principales. El sistema mantiene la calculadora consistente y permite comunicar selección, validación, error y disponibilidad sin ambigüedad.', 'I documented the main states for icons, selectors, fields, and buttons. The system keeps the calculator consistent and clearly communicates selection, validation, errors, and availability.')}
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <figure className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)]">
            <Image src={physaflowComponents} alt={t('Iconos, botones y selectores de tipo de enfriamiento', 'Icons, buttons, and cooling type selectors')} className={imageClass} />
            <figcaption className="border-t border-[var(--color-border)] px-4 py-3 text-secondary text-[var(--color-ink-soft)]">{t('Iconos, botones y selección', 'Icons, buttons, and selection')}</figcaption>
          </figure>
          <figure className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)]">
            <Image src={physaflowFields} alt={t('Campos de entrada y estados de botones de PhysaFlow', 'PhysaFlow input fields and button states')} className={imageClass} />
            <figcaption className="border-t border-[var(--color-border)] px-4 py-3 text-secondary text-[var(--color-ink-soft)]">{t('Inputs, validación y estados', 'Inputs, validation, and states')}</figcaption>
          </figure>
        </div>
      </div>

      <div className="grid border-t border-[var(--color-border)] lg:grid-cols-[0.72fr_1.28fr]">
        <div className="p-6 md:p-12 lg:p-16">
          <span className="text-label uppercase text-[var(--color-accent-ink)]">UX Writing</span>
          <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('Claridad en el momento clave', 'Clarity when it matters most')}</h4>
          <p className="mt-5 max-w-lg text-copy text-[var(--color-ink-soft)]">
            {t('Definí el contenido del resultado inmediato en inglés y español. El mensaje explica la capacidad desaprovechada, el impacto anual estimado y las siguientes acciones sin exigir registro previo.', 'I wrote the results copy in English and Spanish. It explains the unused capacity, the estimated annual impact, and what users can do next, without requiring them to sign up first.')}
          </p>
        </div>
        <div className="flex items-center border-t border-[var(--color-border)] bg-[var(--color-panel)] p-4 md:p-8 lg:border-l lg:border-t-0">
          <Image src={physaflowUxWriting} alt={t('Documento bilingüe de UX Writing para el resultado inmediato', 'Bilingual UX writing documentation for the instant results')} className="mx-auto block h-auto max-h-[58rem] max-w-full" />
        </div>
      </div>

      <div className="border-t border-[var(--color-border)] px-6 py-14 md:px-12 md:py-20 lg:px-16">
        <div className="mb-10 max-w-3xl">
          <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Flujo completo', 'End-to-end flow')}</span>
          <h4 className="mt-4 text-case-heading text-[var(--color-ink)]">{t('De los datos al análisis', 'From inputs to analysis')}</h4>
          <p className="mt-5 text-copy text-[var(--color-ink-soft)]">
            {t('El flujo conecta la captura inicial, el resultado inmediato, la solicitud opcional de correo y el análisis profundo. Las versiones móvil y escritorio conservan la misma prioridad de información.', 'The flow connects data entry, instant results, an optional email prompt, and in-depth analysis. Mobile and desktop versions prioritize the same information.')}
          </p>
        </div>
        <figure className="overflow-hidden border border-[var(--color-border)] bg-[var(--color-panel)] p-3 md:p-6">
          <Image src={physaflowCompleteFlow} alt={t('Flujo completo responsive de la calculadora PhysaFlow', 'End-to-end PhysaFlow calculator flow on mobile and desktop')} className="mx-auto block h-auto max-h-[64rem] max-w-full" />
        </figure>
      </div>

      {prototypeUrl && (
        <div className="flex flex-col items-start justify-between gap-8 border-t border-[var(--color-border)] bg-[linear-gradient(135deg,var(--color-panel),var(--color-accent-dim))] px-6 py-12 md:flex-row md:items-center md:px-12 lg:px-16">
          <div>
            <span className="text-label uppercase text-[var(--color-accent-ink)]">{t('Producto publicado', 'Live product')}</span>
            <h4 className="mt-3 text-case-heading text-[var(--color-ink)]">{t('Prueba la calculadora PhysaFlow', 'Try the PhysaFlow calculator')}</h4>
          </div>
          <motion.a
            href={prototypeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[var(--color-accent)] px-6 py-3.5 text-action uppercase text-[var(--color-on-accent)]"
            whileHover={{ scale: 1.03, backgroundColor: 'var(--color-accent-light)' }}
            whileTap={{ scale: 0.97 }}
          >
            {t('Abrir calculadora', 'Open calculator')} <span aria-hidden="true">↗</span>
          </motion.a>
        </div>
      )}
    </div>
  )
}

function CVDownload({ language }: { language: Language }) {
  const t = translate(language)
  const trigger = useRef<HTMLElement>(null)
  const options = [
    { language: 'es', label: t('CV Español', 'Spanish CV') },
    { language: 'en', label: t('CV Inglés', 'English CV') },
  ] as const

  return (
    <details
      className="group mt-9 w-fit max-w-full"
      onKeyDown={event => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return
        event.preventDefault()
        event.currentTarget.open = false
        trigger.current?.focus()
      }}
    >
      <motion.summary
        ref={trigger}
        className="flex min-h-11 list-none items-center justify-between gap-3 border border-[var(--color-accent)] px-6 py-3 text-action uppercase text-[var(--color-accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-light)] [&::-webkit-details-marker]:hidden"
        whileHover={{ backgroundColor: 'var(--color-accent-light)', color: 'var(--color-on-accent)' }}
        whileTap={{ scale: 0.97 }}
      >
        {t('Descargar CV', 'Download CV')}
        <svg aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" viewBox="0 0 16 16" fill="none">
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.summary>

      <ul className="divide-y divide-[var(--color-border)] border border-t-0 border-[var(--color-accent)] bg-[var(--color-panel)]">
        {options.map(option => {
          const file = CV_FILES[option.language]

          return (
            <li key={option.language}>
              <a
                href={`/cv/${file}`}
                download={file}
                hrefLang={option.language}
                type="application/pdf"
                className="flex min-h-11 items-center justify-between gap-3 px-6 py-2 text-action text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent-dim)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-accent-light)] motion-reduce:transition-none"
              >
                  {option.label} <span aria-hidden="true" className="text-[var(--color-accent-ink)]">↓</span>
              </a>
            </li>
          )
        })}
      </ul>
    </details>
  )
}

type Theme = 'light' | 'dark'
const THEME_PREFERENCE = 'javiana-portfolio-theme'

function getSavedTheme(): Theme {
  try {
    return window.localStorage.getItem(THEME_PREFERENCE) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function ThemeSwitch({ theme, language, onToggle }: { theme: Theme; language: Language; onToggle: () => void }) {
  const t = translate(language)
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={t('Modo oscuro', 'Dark mode')}
      title={isDark ? t('Cambiar a modo claro', 'Switch to light mode') : t('Cambiar a modo oscuro', 'Switch to dark mode')}
      onClick={onToggle}
      className="group mr-1 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-light)] md:mr-0"
    >
      <span aria-hidden="true" className="relative grid h-8 w-16 grid-cols-2 place-items-center rounded-full border border-[var(--color-muted)] bg-[var(--color-surface)] text-[var(--color-ink-soft)] group-hover:border-[var(--color-accent-light)]">
        <span className="pointer-events-none absolute inset-0.5">
          <span className={`block h-full w-1/2 rounded-full bg-[var(--color-accent-dim)] ring-1 ring-inset ring-[var(--color-muted)] transition-transform duration-200 motion-reduce:transition-none ${isDark ? 'translate-x-full' : 'translate-x-0'}`} />
        </span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={`relative size-4 ${!isDark ? 'text-[var(--color-accent)]' : ''}`}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.7-1.4 1.4m-10.6 10.6-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3" />
        </svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className={`relative size-4 ${isDark ? 'text-[var(--color-accent)]' : ''}`}>
          <path d="M20.4 15.2A8.6 8.6 0 0 1 8.8 3.6a8.8 8.8 0 1 0 11.6 11.6Z" />
        </svg>
      </span>
    </button>
  )
}

export function PortfolioLayout({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es')
  const [theme, setTheme] = useState<Theme>('dark')
  const themeReady = useRef(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const page = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const router = useRouter()
  const [hash, setHash] = useState('')
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash)
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [pathname])
  const currentPage = pathname.replace(/\/+$/, '') || '/'
  const activeLink = currentPage === '/' && hash && hash !== '#inicio' ? `/${hash}` : currentPage
  const t = translate(language)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useLayoutEffect(() => {
    if (!themeReady.current) {
      const savedTheme = getSavedTheme()
      themeReady.current = true
      document.documentElement.dataset.theme = savedTheme
      if (savedTheme !== theme) {
        setTheme(savedTheme)
        return
      }
    }
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_PREFERENCE, theme)
    } catch {
      // The switch still works when browser storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useEffect(() => {
    const legacyHash = window.location.hash
    if (pathname === '/' && (legacyHash === '#trabajos' || legacyHash === '#contacto')) {
      router.replace(`/${legacyHash.slice(1)}`)
      return
    }
    const pathChanged = lastPath.current !== null && lastPath.current !== pathname
    lastPath.current = pathname
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: 'instant', block: 'start' })
    } else {
      if (pathChanged) page.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, router])

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-ground)] text-[var(--color-ink)]">
      {/* ── NAV ── */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)] backdrop-blur-[12px] bg-[color-mix(in_srgb,var(--color-ground)_94%,transparent)]"
      >
        <div className="flex items-center justify-between px-6 md:px-12 h-14">
          <Link href="/" onClick={() => setMenuOpen(false)} className="text-nav text-[var(--color-ink)] uppercase">
            Javiana Altuve
          </Link>

          {/* Desktop nav */}
          <nav aria-label={t('Navegación principal', 'Main navigation')} className="hidden md:ml-auto md:flex items-center gap-5 lg:gap-10">
            {NAV_LINKS.map((link, i) => (
              <MotionLink
                key={link.href}
                href={link.href}
                onNavigate={() => setHash(link.href.includes('#') ? `#${link.href.split('#')[1]}` : '')}
                aria-current={activeLink === link.href ? (link.href.includes('#') ? 'location' : 'page') : undefined}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="inline-flex min-h-11 items-center text-nav whitespace-nowrap text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] aria-[current=page]:text-[var(--color-accent-ink)] aria-[current=location]:text-[var(--color-accent-ink)] transition-colors duration-200 uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-light)]"
              >
                {link[language]}
              </MotionLink>
            ))}
          </nav>

          <button
            type="button"
            role="switch"
            aria-label={t('Versión en inglés (ES / EN)', 'English version (ES / EN)')}
            aria-checked={language === 'en'}
            onClick={() => setLanguage(current => current === 'es' ? 'en' : 'es')}
            className="group ml-auto mr-1 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-light)] md:mr-2 md:ml-6"
          >
            <span aria-hidden="true" className="relative flex h-8 w-16 items-center rounded-full border border-[var(--color-muted)] bg-[var(--color-surface)] p-0.5 text-nav group-hover:border-[var(--color-accent-light)] md:w-20">
              <span className="pointer-events-none absolute inset-0.5">
                <span className={`block h-full w-1/2 rounded-full bg-[var(--color-accent-dim)] ring-1 ring-inset ring-[var(--color-muted)] transition-transform duration-200 motion-reduce:transition-none ${language === 'en' ? 'translate-x-full' : 'translate-x-0'}`} />
              </span>
              <span className={`relative flex-1 text-center ${language === 'es' ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-soft)]'}`}>ES</span>
              <span className={`relative flex-1 text-center ${language === 'en' ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-soft)]'}`}>EN</span>
            </span>
          </button>

          <ThemeSwitch theme={theme} language={language} onToggle={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} />

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t('Menú', 'Menu')}
            aria-expanded={menuOpen}
          >
            <span className="text-lg">{menuOpen ? '✕' : '≡'}</span>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              aria-label={t('Navegación principal', 'Main navigation')}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-[var(--color-border)]"
            >
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                onNavigate={() => setHash(link.href.includes('#') ? `#${link.href.split('#')[1]}` : '')}
                  aria-current={activeLink === link.href ? (link.href.includes('#') ? 'location' : 'page') : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="block px-6 py-4 text-nav text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] aria-[current=page]:text-[var(--color-accent-ink)] aria-[current=location]:text-[var(--color-accent-ink)] border-b border-[var(--color-border)] transition-colors uppercase focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-accent-light)]"
                >
                  {link[language]}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      <main ref={page} tabIndex={-1} className="flex-1 focus:outline-none">
        <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>
      </main>

      <footer className="px-6 md:px-12 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 border-t border-[var(--color-border)]">
        <span className="text-secondary tracking-[0.05em] text-[var(--color-muted-ink)] uppercase">
          © 2026 Javiana Altuve
        </span>
        <span className="text-secondary text-[var(--color-muted-ink)] italic">
          {t('Diseñado con precisión, pensado para el usuario.', 'Designed with precision and with users in mind.')}
        </span>
      </footer>
    </div>
  )
}

function HomeIntro({ language }: { language: Language }) {
  const t = translate(language)
  const marqueeItems = ['UX / UI', t('DISEÑO DE PRODUCTO', 'PRODUCT DESIGN'), t('INVESTIGACIÓN', 'RESEARCH'), 'AUTO LAYOUT', t('PROTOTIPADO', 'PROTOTYPING'), 'UX RESEARCH']

  return (
    <>
      {/* ── HERO ── */}
      <section
        id="inicio"
        tabIndex={-1}
        className="relative min-h-screen overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-ground)]"
      >
        <div className="grid min-h-screen md:grid-cols-2">
          <div className="order-2 flex items-center border-t border-[var(--color-border)] px-6 py-14 md:order-1 md:border-r md:border-t-0 md:px-12 lg:px-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="mb-6 text-label uppercase text-[var(--color-accent-ink)]">
                {t('Diseñadora UX/UI', 'UX/UI Designer')}
              </p>
              <h1 className="text-display text-[var(--color-ink)]">
                Javiana
                <br />
                Altuve
              </h1>
              <span className="my-8 block h-px w-16 bg-[var(--color-accent)]" />
              <p className="max-w-md text-intro text-[var(--color-ink-soft)]">
                {t('Diseño productos digitales claros y funcionales para experiencias B2B SaaS y E-commerce.', 'I design clear, functional digital products for B2B SaaS and e-commerce.')}
              </p>
              <CVDownload language={language} />
            </motion.div>
          </div>

          <div className="relative order-1 min-h-[48vh] overflow-hidden md:order-2 md:min-h-0">
            <video
              className="absolute inset-0 h-full w-full object-cover object-center [filter:saturate(.62)_brightness(.72)_contrast(1.1)_hue-rotate(8deg)]"
              src="/portfolio/javiana-working.mp4"
              poster={heroVideoPoster.src}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={t('Javiana Altuve trabajando en diseño desde su computador', 'Javiana Altuve working on a design at her computer')}
            />
            <div className="pointer-events-none absolute inset-0 bg-[rgba(45,20,68,0.24)] mix-blend-color" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,6,14,0.18),transparent_42%,rgba(8,6,14,0.62))] md:bg-[linear-gradient(to_right,var(--color-ground)_0%,var(--hero-media-edge)_8%,transparent_34%,rgba(8,6,14,0.3)_100%)]" />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_100px_rgba(8,6,14,0.42)]" />
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-5 right-6 z-10 hidden whitespace-nowrap text-label uppercase text-[var(--hero-media-ink)] text-shadow-[0_1px_3px_var(--hero-media-shadow),0_0_6px_var(--hero-media-shadow)] md:block md:right-12"
        >
          {t('Desliza para explorar', 'Scroll to explore')}
        </motion.p>
      </section>

      {/* ── MARQUEE ── */}
      <div className="overflow-hidden border-b border-[var(--color-border)] py-4 bg-[var(--color-surface)]">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="text-label uppercase shrink-0 text-[var(--color-ink-soft)]"
            >
              {item}
              <span className="ml-10 mr-2 text-[var(--color-accent)]">·</span>
            </span>
          ))}
        </motion.div>
      </div>
    </>
  )
}

function SpecialtyCard({ specialty, language }: { specialty: (typeof SPECIALTIES)[number]; language: Language }) {
  const [imageFailed, setImageFailed] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const { title, description, alt } = specialty[language]
  const t = translate(language)
  const titleId = useId()

  useEffect(() => {
    if (!previewOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [previewOpen])

  return (
    <article className="group relative min-w-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
      <div className={`aspect-video overflow-hidden rounded-lg bg-[var(--color-panel)] ${imageFailed ? '' : 'transition-transform duration-200 group-hover:scale-[1.08] motion-reduce:transition-none'}`}>
        {imageFailed ? (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-[var(--color-ink-soft)]">
            {t('Imagen no disponible', 'Image unavailable')}
          </div>
        ) : (
          <Image
            src={specialty.image}
            alt={alt}
            width={1344}
            height={756}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="block h-full w-full object-contain"
          />
        )}
      </div>
      <h3 className="mt-6 text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--color-ink)]">
        {title}
      </h3>
      <p className="mt-3 text-copy text-[var(--color-ink-soft)]">{description}</p>
      {!imageFailed && (
        <button
          ref={trigger}
          type="button"
          aria-label={t(`Ampliar imagen: ${title}`, `Enlarge image: ${title}`)}
          aria-haspopup="dialog"
          onClick={() => {
            dialog.current?.showModal()
            setPreviewOpen(true)
            closeButton.current?.focus({ preventScroll: true })
          }}
          className="absolute inset-0 cursor-zoom-in rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-[var(--color-accent-light)]"
        >
          <span aria-hidden="true" className="absolute top-7 right-7 grid size-8 place-items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)]">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
              <path d="M11.5 4H16v4.5m0-4.5-5 5m-2.5 7H4v-4.5m0 4.5 5-5" />
            </svg>
          </span>
        </button>
      )}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => {
          setPreviewOpen(false)
          trigger.current?.focus({ preventScroll: true })
        }}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-[52rem] overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] backdrop:bg-[#29242F]/75"
      >
        <div className="p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id={titleId} className="text-case-heading">{title}</h2>
            <button
              type="button"
              ref={closeButton}
              onClick={() => dialog.current?.close()}
              aria-label={t('Cerrar vista previa', 'Close preview')}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--color-muted)] text-[var(--color-ink)] hover:bg-[var(--color-accent-dim)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-light)]"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-5">
                <path d="m5 5 10 10M15 5 5 15" />
              </svg>
            </button>
          </div>
          {previewOpen && (
            imageFailed ? (
              <p className="py-10 text-center text-copy text-[var(--color-ink-soft)]">{t('Imagen no disponible', 'Image unavailable')}</p>
            ) : (
              <Image
                src={specialty.image}
                alt={alt}
                width={1344}
                height={756}
                onError={() => setImageFailed(true)}
                className="block h-auto max-h-[65dvh] w-full rounded-lg bg-[var(--color-panel)] object-contain"
              />
            )
          )}
        </div>
      </dialog>
    </article>
  )
}

export function WorkPage() {
  const language = useContext(LanguageContext)
  const t = translate(language)
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [pendingSection, setPendingSection] = useState<string | null>(null)

  useEffect(() => {
    if (!pendingSection || !activeProject) return

    const timeout = window.setTimeout(() => {
      const target = document.getElementById(pendingSection)
      target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
      setPendingSection(null)
    }, 480)

    return () => window.clearTimeout(timeout)
  }, [activeProject, pendingSection])

  return (
    <section id="trabajos" className="pt-14" aria-labelledby="works-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-3 px-6 md:px-12 py-8 md:py-10 border-b border-[var(--color-border)]">
          <h1 id="works-heading" className="text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--color-ink)]">
            {t('Trabajos seleccionados', 'Selected work')}
          </h1>
          <span className="text-secondary tabular-nums text-[var(--color-muted-ink)]">2024–2026</span>
        </div>

        <section aria-labelledby="specialties-heading" className="border-b border-[var(--color-border)] p-6 md:p-12">
          <h2 id="specialties-heading" className="mb-5 text-case-heading text-[var(--color-ink)]">
            {t('Áreas de especialidad', 'Areas of expertise')}
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SPECIALTIES.map(specialty => <SpecialtyCard key={specialty.image.src} specialty={specialty} language={language} />)}
          </div>
        </section>

        <div className="min-w-0 border-b border-[var(--color-border)] px-6 py-8 md:px-12">
          <ToolsCarousel language={language} />
        </div>

        <section aria-labelledby="case-studies-heading" className="space-y-5 p-6 md:p-12">
          <h2 id="case-studies-heading" className="text-case-heading text-[var(--color-ink)]">
            {t('Casos de estudio', 'Case studies')}
          </h2>
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className={`overflow-hidden rounded-2xl border transition-colors ${
                activeProject === project.id
                  ? 'border-[var(--color-accent)]'
                  : 'border-[var(--color-border)] hover:border-[var(--color-muted)]'
              }`}
            >
              <div className="group block w-full bg-[var(--color-surface)] text-left">
                <div className="grid md:grid-cols-[0.72fr_1.28fr]">
                  <div className="relative h-48 overflow-hidden bg-[var(--color-ground)] md:h-60">
                    <Image
                      width={1000}
                    height={700}
                    src={project.localImg ?? `https://images.unsplash.com/${project.img}?w=800&h=500&fit=crop&auto=format`}
                      alt={t(`Vista previa de ${project.title}`, `${project.title} preview`)}
                      className="h-full w-full object-cover object-top opacity-75 grayscale transition-all duration-500 group-hover:scale-[1.025] group-hover:opacity-100 group-hover:grayscale-0"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,rgba(8,6,14,0.68))]" />
                  </div>
                  <div className="flex flex-col justify-between border-t border-[var(--color-border)] p-5 md:border-l md:border-t-0 md:p-8">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-project text-[var(--color-ink)]">{project.title}</h3>
                        <span className="pt-1 text-secondary tabular-nums text-[var(--color-ink-soft)]">{project.year}</span>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map(tag => {
                          const physaflowTargets: Record<string, string> = {
                            SaaS: 'physaflow-overview',
                            Dashboard: 'physaflow-dashboard',
                            B2B: 'physaflow-b2b',
                          }
                          const littleCottonTargets: Record<string, string> = {
                            'E-commerce': 'little-cotton-overview',
                            Wireframes: 'little-cotton-mobile',
                            Conversión: 'little-cotton-conversion',
                          }
                          const target = project.id === '01'
                            ? physaflowTargets[tag]
                            : project.id === '02'
                              ? littleCottonTargets[tag]
                              : undefined

                          return target ? (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => {
                                setActiveProject(project.id)
                                setPendingSection(target)
                              }}
                              className="border border-[var(--color-muted)] px-2.5 py-1 text-label uppercase text-[var(--color-ink-soft)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-dim)] hover:text-[var(--color-accent-light)]"
                            >
                              {tag === 'Conversión' ? t(tag, 'Conversion') : tag}
                            </button>
                          ) : (
                            <span key={tag} className="border border-[var(--color-border)] px-2.5 py-1 text-label uppercase text-[var(--color-ink-soft)]">
                              {tag === 'Conversión' ? t(tag, 'Conversion') : tag}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
                        aria-expanded={activeProject === project.id}
                        className="inline-flex items-center gap-2 text-action uppercase text-[var(--color-accent-ink)] transition-colors hover:text-[var(--color-accent-ink-hover)]"
                      >
                        {activeProject === project.id ? t('Cerrar información', 'Close details') : t('Documentación del sistema de diseño', 'Design System Documentation')}
                        <span aria-hidden="true">{activeProject === project.id ? '−' : '↘'}</span>
                      </button>
                      {project.siteLink && (
                        <motion.a
                          href={project.siteLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-action uppercase text-[var(--color-on-accent)]"
                          whileHover={{ scale: 1.04, backgroundColor: 'var(--color-accent-light)' }}
                          whileTap={{ scale: 0.97 }}
                        >
                          {t('Ir al sitio web', 'Visit website')} <span aria-hidden="true">↗</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {activeProject === project.id && (
                  <motion.div
                    key={`${project.id}-detail`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-panel)] px-6 py-4 md:px-12">
                      <span className="text-label uppercase text-[var(--color-ink-soft)]">
                        {t('Archivo abierto', 'Case study')} · {project.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(null)}
                        className="text-action uppercase text-[var(--color-accent-ink)] transition-colors hover:text-[var(--color-accent-ink-hover)]"
                      >
                        {t('Cerrar', 'Close')} ×
                      </button>
                    </div>

                    {project.id === '02' ? (
                      <LittleCottonCaseStudy language={language} />
                    ) : project.id === '01' ? (
                      <PhysaflowCaseStudy language={language} prototypeUrl={project.link} />
                    ) : (
                      <div className="grid border-t border-[var(--color-border)] bg-[var(--color-surface)] md:grid-cols-2">
                        <div className="flex flex-col justify-between border-b border-[var(--color-border)] p-6 md:border-b-0 md:border-r md:p-12">
                          <p className="mb-8 text-copy text-[var(--color-ink-soft)]">{project.desc[language]}</p>
                          <a
                            href={project.link ?? '#'}
                            target={project.link ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-action uppercase text-[var(--color-accent-ink)] transition-colors hover:text-[var(--color-accent-ink-hover)]"
                          >
                            {t('Ver caso de estudio', 'View case study')} →
                          </a>
                        </div>
                        <div className="h-72 overflow-hidden md:h-[26rem]">
                          <Image
                            width={1000}
                    height={700}
                    src={project.localImg ?? `https://images.unsplash.com/${project.img}?w=1000&h=700&fit=crop&auto=format`}
                            alt={project.title}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </section>
    </section>
  )
}

function HomeDetails({ language }: { language: Language }) {
  const t = translate(language)

  return (
    <>
      {/* ── SOBRE MÍ ── */}
      <section id="sobre" tabIndex={-1} className="scroll-mt-14 border-b border-[var(--color-border)]">
        <div className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-[var(--color-border)]">
          <span className="text-label uppercase text-[var(--color-muted-ink)]">
            {t('Sobre Mí', 'About me')}
          </span>
        </div>

        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)]">

          {/* Bio */}
          <div className="p-6 md:p-12">
            <FadeUp>
              <h2
                className="text-[clamp(2rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--color-ink)]"
              >
                {t('Hola, soy', 'Hi, I’m')} <strong>Javiana Altuve</strong>,
              </h2>
              <p className="mt-5 text-subtitle text-[var(--color-accent-ink)]">
                {language === 'en' && 'a '}<strong>{t('Diseñadora UX/UI', 'UX/UI designer')}</strong>,{' '}
                {t('enfocada en crear experiencias digitales que conectan las necesidades de los usuarios con los objetivos del negocio.', 'focused on creating digital experiences that align user needs with business goals.')}
              </p>
              <span className="my-8 block h-px w-16 bg-[var(--color-accent)]" />
              <div className="max-w-xl space-y-6">
                <p className="text-intro text-[var(--color-ink-soft)]">
                  {t('Diseño', 'I design')} <strong>{t('websites, landing pages y productos digitales', 'websites, landing pages, and digital products')}</strong>,{' '}
                  {t('especialmente para entornos', 'especially for')}{' '}
                  <strong>{t('B2B SaaS y E-commerce', 'B2B SaaS and e-commerce')}</strong>,{' '}
                  {t('combinando UX Research, arquitectura de información, user flows, wireframes y prototipos.', 'combining UX research, information architecture, user flows, wireframes, and prototypes.')}
                </p>
                <p className="text-copy text-[var(--color-ink-soft)]">
                  {t('Me gusta transformar problemas complejos en experiencias intuitivas, interfaces visualmente atractivas y soluciones funcionales, cuidando la usabilidad, la consistencia visual y la conversión. También desarrollo identidades visuales y piezas gráficas.', 'I enjoy turning complex problems into intuitive experiences, visually appealing interfaces, and practical solutions, with attention to usability, visual consistency, and conversion. I also create visual identities and graphic assets.')}
                </p>
              </div>
              <Link
                href="/contacto"
                className="mt-7 inline-flex min-h-11 items-center gap-2 text-action uppercase text-[var(--color-accent-ink)] transition-colors hover:text-[var(--color-accent-ink-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-light)]"
              >
                {t('Hablemos y conectemos', 'Let’s connect')} <span aria-hidden="true">→</span>
              </Link>
            </FadeUp>
          </div>

          {/* Foto */}
          <div className="flex flex-col justify-center p-6 md:p-12">
            <div className="overflow-hidden border border-[var(--color-border)]">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <Image
                  src={javianaPhoto}
                  alt={t('Retrato de Javiana Altuve', 'Portrait of Javiana Altuve')}
                  className="block h-80 w-full object-cover object-center [filter:grayscale(85%)_contrast(1.06)_brightness(.78)] md:h-[28rem]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export function ContactPage() {
  const language = useContext(LanguageContext)
  const t = translate(language)

  return (
      <section id="contacto" aria-labelledby="contact-heading" className="pt-14">
        <div className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-[var(--color-border)]">
          <span className="text-label uppercase text-[var(--color-muted-ink)]">
            {t('Contacto', 'Contact')}
          </span>
        </div>

        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)]">

          {/* CTA */}
          <div className="p-6 md:p-16 flex flex-col justify-center">
            <div>
              <h1 id="contact-heading"
                className="text-[clamp(2.5rem,5.8vw,5.5rem)] font-medium leading-none tracking-[-0.035em] wrap-break-word text-[var(--color-ink)] mb-8"
              >
                {t('HABLEMOS.', 'LET’S TALK.')}
              </h1>
              <div className="mb-10 max-w-sm space-y-4 text-copy text-[var(--color-ink-soft)]">
                <p>{t('Disponible para integrarme a equipos de producto, colaborar en proyectos a largo plazo y desarrollar proyectos freelance seleccionados.', 'I’m available to join product teams, collaborate on long-term projects, and take on select freelance projects.')}</p>
                <p>{t('¿Tienes una propuesta o proyecto en mente? Me encantará conversar.', 'Have a proposal or project in mind? I’d love to talk.')}</p>
                <p><strong>{t('Tiempo de respuesta: menos de 24 horas.', 'Response time: less than 24 hours.')}</strong></p>
              </div>
              <motion.a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-4 border border-[var(--color-accent)] px-7 py-3.5 text-action uppercase text-[var(--color-accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-light)]"
                whileHover={{ backgroundColor: 'var(--color-accent-light)', color: 'var(--color-on-accent)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                {t('Enviar por Gmail', 'Send via Gmail')} <span aria-hidden="true">↗</span>
              </motion.a>
            </div>
          </div>

          {/* Perfiles */}
          <div className="p-6 md:p-16">
            <p className="text-label uppercase text-[var(--color-muted-ink)] mb-8">
              {t('Perfiles', 'Profiles')}
            </p>
            {[
              { label: 'GitHub', handle: 'github.com/javialtuve', href: 'https://github.com/javialtuve' },
              { label: 'LinkedIn', handle: 'linkedin.com/in/javalt', href: 'https://www.linkedin.com/in/javalt/' },
            ].map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-light)]"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ x: 4 }}
              >
                <span
                  className="text-subtitle text-[var(--color-ink)] group-hover:text-[var(--color-accent-light)] transition-colors"
                >
                  {link.label}
                </span>
                <span className="text-secondary wrap-anywhere text-[var(--color-ink-soft)] group-hover:text-[var(--color-accent-light)] transition-colors">
                  {link.handle} ↗
                </span>
              </motion.a>
            ))}

            <div className="mt-10 p-5 border border-[var(--color-border)] bg-[var(--color-panel)]">
              <p className="text-label uppercase text-[var(--color-ink-soft)] mb-2">
                {t('Estado actual', 'Current status')}
              </p>
              <div className="flex items-center gap-2.5">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <span className="text-secondary text-[var(--color-ink)]">
                  {t('Disponible para nuevos proyectos', 'Available for new projects')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export function HomePage() {
  const language = useContext(LanguageContext)

  return (
    <>
      <HomeIntro language={language} />
      <HomeDetails language={language} />
    </>
  )
}
