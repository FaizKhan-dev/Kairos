import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { isLocalFrame, kairosMedia, money, photos, type Frame, type Product } from './collection'

export const ASSET_BASE =
  'https://www.gstatic.com/aistudio/starter-apps/assets/editorial-fashion-store/'

const paths = {
  upRight: 'M3 21 21 3M4 3h17v17',
  right: 'M1 12h21m-9-9 9 9-9 9',
  left: 'M23 12H2m9 9-9-9 9-9',
  up: 'M12 23V2m-9 9 9-9 9 9',
  plus: 'M2 12h20M12 2v20',
  minus: 'M2 12h20',
  close: 'M3 3l18 18M21 3 3 21',
  search: 'M17 17l6 6M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
  menu: 'M1 8h22M1 16h22',
  down: 'm4 8 8 8 8-8',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
}
export function Icon({ name, stroke = 1.8 }: { name: keyof typeof paths; stroke?: number }) {
  return (
    <svg
      className="icon"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      viewBox="0 0 24 24"
    >
      <path d={paths[name]} />
    </svg>
  )
}

export function Photo({
  frame,
  sizes,
  eager = false,
}: {
  frame: Frame
  sizes: string
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const [loading, setLoading] = useState(true)

  if (isLocalFrame(frame)) {
    const [width, height, alt, src] = kairosMedia[frame]
    if (failed)
      return (
        <span className="photo-error" role="img" aria-label={alt}>
          Photograph unavailable
        </span>
      )
    return (
      <img
        aria-busy={loading}
        onLoad={() => setLoading(false)}
        onError={() => setFailed(true)}
        src={src}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        draggable="false"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
      />
    )
  }

  const [width, height, alt] = photos[frame]
  if (failed)
    return (
      <span className="photo-error" role="img" aria-label={alt}>
        Photograph unavailable
      </span>
    )
  const base = ASSET_BASE + frame
  return (
    <img
      aria-busy={loading}
      onLoad={() => setLoading(false)}
      onError={() => setFailed(true)}
      src={base + '.webp'}
      srcSet={base + '-sm.webp 640w, ' + base + '.webp ' + width + 'w'}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      draggable="false"
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
    />
  )
}

export function Wordmark() {
  return <img className="wordmark" src="/kairos.svg" alt="KAIROS" width="1160" height="200" />
}

export function Flat({ p, lazy = false }: { p: Product; lazy?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <Photo frame={p.frame} sizes="50vw" />
  return (
    <img
      className="flat"
      loading={lazy ? 'lazy' : 'eager'}
      onError={() => setFailed(true)}
      src={ASSET_BASE + p.id + '.webp'}
      width="624"
      height="624"
      alt={p.color + ' ' + p.name}
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      draggable="false"
    />
  )
}

export function Grid({ items }: { items: Product[] }) {
  return (
    <div className={items.length === 3 ? 'grid trio' : 'grid'}>
      {items.map((p) => (
        <Link key={p.id} to={'/product/' + p.id} className="card">
          <div className="swapper" aria-hidden="true">
            <Flat p={p} lazy />
            <Photo frame={p.frame} sizes="(max-width: 740px) 48vw, 25vw" />
          </div>
          <div className="card-caption">
            <span>{p.name}</span>
            <span>{money(p.price)}</span>
            <span className="muted">
              {p.category} · {p.color}
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export function Heading({
  title,
  to,
  children,
}: {
  title: string
  to: string
  children: ReactNode
}) {
  return (
    <div className="section-heading row">
      <h2>{title}</h2>
      <Link className="arrow" to={to}>
        {children}
        <Icon name="upRight" />
      </Link>
    </div>
  )
}

export function Gallery({ slides, label }: { slides: ReactNode[]; label: string }) {
  const [index, set] = useState(0)
  const origin = useRef(0)
  const move = (n: number) => set((i) => (i + n + slides.length) % slides.length)
  return (
    <section
      className="gallery"
      aria-label={label}
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}
      onTouchStart={(e) => (origin.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const delta = e.changedTouches[0].clientX - origin.current
        if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1)
      }}
    >
      <div className="stage" aria-live="polite">
        <div className="slide" key={index}>
          {slides[index]}
        </div>
      </div>
      <div className="gallery-nav">
        <button aria-label="Previous image" onClick={() => move(-1)}>
          <Icon name="left" />
        </button>
        <span>
          0{index + 1} / 0{slides.length}
        </span>
        <button aria-label="Next image" onClick={() => move(1)}>
          <Icon name="right" />
        </button>
      </div>
    </section>
  )
}
