import { useEffect, useRef, useState } from 'react'
import { Check, Minus, Plus, X } from 'lucide-react'
import { pageContent, type MediaItem } from './config/content'
import { links } from './config/links'
import { seo } from './config/seo'
import { theme } from './config/theme'
import { withAttributionParams } from './utils/attribution'

const placeholder = (item: MediaItem, priority = false) => item.src ? (
  <img src={item.src} alt={item.alt} width={imageDimensions[item.ratio].width} height={imageDimensions[item.ratio].height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding={priority ? 'sync' : 'async'} />
) : <div className="placeholder" role="img" aria-label={item.alt}><span>{item.label}</span><small>{item.ratio === '3:2' ? '1200 × 800' : item.ratio === '3:4' ? '1200 × 1600' : item.ratio === '9:16' ? '1080 × 1920' : item.ratio === '2:3' ? '1200 × 1800' : '1200 × 1200'} • {item.ratio}</small></div>

const imageDimensions: Record<MediaItem['ratio'], { width: number; height: number }> = {
  '1:1': { width: 1200, height: 1200 },
  '2:3': { width: 1200, height: 1800 },
  '3:2': { width: 1200, height: 800 },
  '3:4': { width: 1200, height: 1600 },
  '9:16': { width: 1080, height: 1920 },
}

function Button({ children, onClick, href, kind = 'primary' }: { children: React.ReactNode; onClick?: () => void; href?: string; kind?: 'primary' | 'secondary' }) {
  const className = `button button-${kind}`
  return href ? <a className={className} href={href}>{children}</a> : <button className={className} type="button" onClick={onClick} disabled={!onClick}>{children}</button>
}

function UrgencyBar() {
  if (!pageContent.urgencyBar.enabled) return null
  return <div className="urgency">{pageContent.urgencyBar.text}</div>
}

function Price({ data }: { data: { previousPrice: string; installmentCount: number; installmentValue: string; cashValue: string } }) {
  const ready = data.previousPrice || data.installmentValue || data.cashValue
  return <div className="price" aria-label={ready ? 'Preço da oferta' : 'Preço a definir'}>
    {data.previousPrice && <span className="price-before"><s>De {data.previousPrice}</s> por apenas</span>}
    <strong>{data.installmentCount && data.installmentValue ? `${data.installmentCount}x de ${data.installmentValue}` : data.cashValue || 'Preço a definir'}</strong>
    {data.installmentCount > 0 && data.cashValue && <span>ou <b>{data.cashValue}</b> à vista no PIX</span>}
  </div>
}

function Carousel() {
  const ref = useRef<HTMLDivElement>(null)
  const items = [...pageContent.results.items, ...pageContent.results.items]
  const segmentWidth = () => (ref.current?.scrollWidth ?? 0) / 2

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let initialized = false
    const initialize = () => {
      const segment = segmentWidth()
      if (!segment) return
      if (!initialized) {
      element.scrollLeft = Math.max(0, segment - element.clientWidth)
        initialized = true
        return
      }
      const offset = ((element.scrollLeft % segment) + segment) % segment
      element.scrollLeft = offset + (element.scrollLeft >= segment ? segment : 0)
    }
    initialize()
    let frame = 0
    let previousTime = performance.now()
    const animate = (time: number) => {
      const segment = segmentWidth()
      if (segment) {
        element.scrollLeft += ((time - previousTime) / 1000) * 75
        if (element.scrollLeft >= segment) element.scrollLeft -= segment
      }
      previousTime = time
      frame = window.requestAnimationFrame(animate)
    }
    const observer = new ResizeObserver(initialize)
    observer.observe(element)
    frame = window.requestAnimationFrame(animate)
    window.addEventListener('resize', initialize)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', initialize)
    }
  }, [])

  return <div className="carousel-wrap">
    <div className="carousel" ref={ref} aria-label="Galeria de resultados">
      {items.map((item, index) => <article className="result-card" aria-hidden={index >= pageContent.results.items.length} key={index}>{placeholder(item)}</article>)}
    </div>
  </div>
}

function Modules() {
  const [open, setOpen] = useState<number[]>([])
  const toggle = (index: number) => setOpen(old => old.includes(index) ? old.filter(item => item !== index) : [...old, index])
  return <div className="card-grid">{pageContent.modules.map((item, index) => {
    const expanded = open.includes(index)
    return <article className="content-card" key={item.eyebrow}>
      <div className="square-media">{placeholder(item)}</div><span className="card-tag">{item.eyebrow}</span><h3>{item.title}</h3>
      <button className="accordion-trigger" onClick={() => toggle(index)} aria-expanded={expanded} aria-controls={`module-${index}`}><span>Clique aqui</span>{expanded ? <Minus /> : <Plus />}</button>
      <div className="accordion-panel" id={`module-${index}`} hidden={!expanded}><p>{item.description}</p></div>
    </article>
  })}</div>
}

function UpgradeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement
    document.body.style.overflow = 'hidden'; closeButton.current?.focus()
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab' && dialog.current) {
        const focusable = [...dialog.current.querySelectorAll<HTMLElement>('button,a[href]')]
        const first = focusable[0], last = focusable.at(-1)
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener('keydown', keydown)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', keydown); previous?.focus() }
  }, [open, onClose])
  if (!open) return null
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <div className="modal" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button ref={closeButton} className="close" onClick={onClose} aria-label="Fechar"><X /></button>
      {pageContent.offers.popup.eyebrow && <span className="eyebrow">{pageContent.offers.popup.eyebrow}</span>}{pageContent.offers.popup.message && <p>{pageContent.offers.popup.message}</p>}<h2 id="modal-title">{pageContent.offers.popup.title}</h2>
      <FeatureList items={pageContent.offers.complete.items} /><Price data={pageContent.offers.popup} />
      <Button href={links.checkoutUpgrade ? withAttributionParams(links.checkoutUpgrade) : undefined}>{pageContent.offers.popup.ctaLabel}</Button>
      <Button kind="secondary" onClick={() => { onClose(); if (links.checkoutSimple) window.location.href = withAttributionParams(links.checkoutSimple) }}>{pageContent.offers.popup.secondaryLabel}</Button>
    </div>
  </div>
}

type FeatureItem = string | { label: string; value?: string }

const FeatureList = ({ items }: { items: readonly FeatureItem[] }) => <ul className="feature-list">{items.map(item => {
  const label = typeof item === 'string' ? item : item.label
  const value = typeof item === 'string' ? '' : item.value
  return <li key={label}><Check aria-hidden="true" /><span>{label}{value && <> <s className="bonus-value">{value}</s></>}</span></li>
})}</ul>

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  useEffect(() => {
    document.title = seo.title
    const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
      if (!content) return
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attribute, key); document.head.append(tag) }
      tag.content = content
    }
    setMeta('name', 'description', seo.description)
    setMeta('name', 'robots', seo.robots)
    setMeta('property', 'og:title', seo.ogTitle)
    setMeta('property', 'og:description', seo.ogDescription)
    setMeta('property', 'og:image', seo.ogImage)
    if (seo.canonical) {
      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical) }
      canonical.href = seo.canonical
    }
    Object.entries({ '--brand-primary': theme.brand.primary, '--brand-primary-dark': theme.brand.primaryDark, '--brand-primary-light': theme.brand.primaryLight, '--cta-color': theme.cta.color, '--cta-dark': theme.cta.dark, '--cta-light': theme.cta.light, '--background-dark': theme.brand.primaryDark, '--background-section': theme.section.background, '--background-card': theme.section.card, '--background-card-light': theme.section.cardLight, '--border-soft': theme.section.border }).forEach(([key, value]) => document.documentElement.style.setProperty(key, value))
  }, [])
  return <>
    <UrgencyBar />
    <main>
      <section className="hero"><div className="container hero-inner"><div className="hero-media">{placeholder({ src: pageContent.hero.image, alt: pageContent.hero.imageAlt, label: 'Imagem da Hero', ratio: '3:2' }, true)}</div><h1>{pageContent.hero.headline.split('uma nova fonte de renda')[0]}<mark className="hero-highlight">uma nova fonte de renda</mark>{pageContent.hero.headline.split('uma nova fonte de renda')[1]}</h1><p className="lead">{pageContent.hero.body.split('suas primeiras criações em prática em até 7 dias.')[0]}<strong>suas primeiras criações em prática em até 7 dias.</strong></p><div className="hero-action"><Button onClick={() => document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' })}>{pageContent.hero.ctaLabel}</Button><img src={pageContent.hero.securityImage} alt={pageContent.hero.securityImageAlt} width="525" height="44" /></div></div></section>
      <section className="section section-results"><div className="container"><h2>{pageContent.results.title}</h2><Carousel /></div></section>
      <section className="section section-modules"><div className="container"><h2>{pageContent.modulesSection.title}</h2><Modules /></div></section>
      <section className="section section-bonuses"><div className="container"><h2>{pageContent.bonusesSection.title}</h2><div className="card-grid">{pageContent.bonuses.map(item => <article className="content-card bonus" key={item.eyebrow}><div className="square-media">{placeholder(item)}</div><span className="card-tag">🎁 {item.eyebrow}:</span><h3>{item.title}</h3><p>{item.description}</p>{item.value && <s>{item.value}</s>}</article>)}</div></div></section>
      <section className="section" id="ofertas"><div className="container"><h2>{pageContent.offersSection.title}</h2><div className="offers">
        <article className="offer-card"><h3>{pageContent.offers.simple.title}</h3><FeatureList items={pageContent.offers.simple.items} /><Price data={pageContent.offers.simple} /><div className="offer-action"><Button kind="secondary" onClick={() => setModalOpen(true)}>{pageContent.offers.simple.ctaLabel}</Button><img src={pageContent.offersSection.paymentSecurityImage} alt={pageContent.offersSection.paymentSecurityAlt} width="554" height="119" loading="lazy" /></div></article>
        <article className="offer-card featured"><span className="offer-badge">{pageContent.offers.complete.badge}</span><h3>{pageContent.offers.complete.title}</h3><FeatureList items={pageContent.offers.complete.items} /><Price data={pageContent.offers.complete} /><div className="offer-action"><Button href={links.checkoutComplete ? withAttributionParams(links.checkoutComplete) : undefined}>{pageContent.offers.complete.ctaLabel}</Button><img src={pageContent.offersSection.paymentSecurityImage} alt={pageContent.offersSection.paymentSecurityAlt} width="554" height="119" loading="lazy" /></div></article>
      </div></div></section>
      <section className="section section-guarantee"><div className="container guarantee"><img className="guarantee-seal" src={pageContent.guarantee.image} alt={pageContent.guarantee.imageAlt} width="523" height="523" loading="lazy" /><div><h2>{pageContent.guarantee.title}</h2><p>{pageContent.guarantee.body}</p></div></div></section>
      <section className="section"><div className="container narrow"><h2>{pageContent.faqSection.title}</h2><div className="faq">{pageContent.faq.map((item, index) => { const expanded = faqOpen === index; return <div className="faq-item" key={item.question}><button onClick={() => setFaqOpen(expanded ? null : index)} aria-expanded={expanded} aria-controls={`faq-${index}`}><span>{item.question}</span>{expanded ? <Minus /> : <Plus />}</button><div id={`faq-${index}`} hidden={!expanded}><p>{item.answer}</p></div></div> })}</div></div></section>
    </main>
    <footer><div className="container"><strong>{pageContent.footer.brand}</strong><p>{pageContent.footer.copyright}</p><nav aria-label="Links legais">{links.privacy && <a href={links.privacy}>Privacidade</a>}{links.terms && <a href={links.terms}>Termos</a>}{links.support && <a href={links.support}>Suporte</a>}</nav></div></footer>
    <UpgradeModal open={modalOpen} onClose={() => setModalOpen(false)} />
  </>
}

export default App
