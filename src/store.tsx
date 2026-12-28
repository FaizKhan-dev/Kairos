import { useState } from 'react'
import { Link, useLocation, useOutletContext, useParams, useSearchParams } from 'react-router-dom'
import {
  categoryPath,
  money,
  navCategories,
  occasionPath,
  occasions,
  outfits,
  pieces,
  product,
  selectPieces,
  type Product,
} from './collection'
import { Flat, Grid, Gallery, Heading, Icon, Photo } from './ui'
import type { Store } from './main'

export function Missing() {
  return (
    <section className="empty">
      <h1>Page unavailable</h1>
      <Link to="/shop" className="arrow">
        Explore all gifts <Icon name="right" />
      </Link>
    </section>
  )
}

export function Shop() {
  const { category } = useParams()
  const [params, set] = useSearchParams()
  const slug = category || ''
  const meta = navCategories.find((c) => c.slug === slug)
  if (!meta) return <Missing />

  const activeOccasion = params.get('occasion') || ''
  const occasionMeta = occasions.find((o) => o.slug === activeOccasion)
  const sort = params.get('sort') || ''

  let items = pieces.filter((p) => {
    if (slug === 'trending') return Boolean(p.trending)
    if (slug === 'her') return p.recipient === 'Her' || p.recipient === 'Anyone'
    if (slug === 'him') return p.recipient === 'Him' || p.recipient === 'Anyone'
    if (slug === 'accessories') return p.category === 'Accessories'
    if (slug === 'clothing') return p.category === 'Clothing'
    if (meta.upcoming) return false
    return true
  })

  if (occasionMeta) {
    items = items.filter((p) => p.occasions.includes(occasionMeta.name))
  }

  if (sort === 'asc' || sort === 'desc') {
    items = [...items].sort((a, b) => (sort === 'asc' ? 1 : -1) * (a.price - b.price))
  }

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    set(next)
  }

  return (
    <section className="shop">
      <h1>{occasionMeta ? occasionMeta.name : meta.name}</h1>
      <p className="shop-lead">{occasionMeta ? occasionMeta.note : meta.description}</p>
      <div className="filters row">
        <nav aria-label="Categories">
          {navCategories.map((c) => (
            <Link
              key={c.name}
              to={c.slug ? '/shop/' + c.slug : '/shop'}
              aria-current={meta.slug === c.slug && !occasionMeta ? 'page' : undefined}
            >
              {c.name}
            </Link>
          ))}
        </nav>
        {!meta.upcoming && (
          <div className="filter-controls">
            <label>
              {occasionMeta ? occasionMeta.name : 'Occasion'} <Icon name="down" />
              <select
                aria-label="Filter by occasion"
                value={activeOccasion}
                onChange={(e) => updateParam('occasion', e.target.value)}
              >
                <option value="">All occasions</option>
                {occasions.map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {sort === 'asc' ? 'Lowest first' : sort === 'desc' ? 'Highest first' : 'Order by'}{' '}
              <Icon name="down" />
              <select
                aria-label="Sort by"
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value)}
              >
                <option value="">Curated</option>
                <option value="asc">Price: lowest first</option>
                <option value="desc">Price: highest first</option>
              </select>
            </label>
          </div>
        )}
      </div>

      {meta.upcoming ? (
        <div className="upcoming-category">
          <div className="upcoming-media">
            <Photo frame={meta.frame} sizes="(max-width: 740px) 100vw, 52vw" eager />
          </div>
          <div className="upcoming-body">
            <h2>Vendor selection in progress</h2>
            <p>
              {meta.description} Product names, vendor partners, pricing, and delivery availability
              for {meta.name} will be added here directly once confirmed—no placeholder pricing or
              fabricated stock.
            </p>
            <p className="muted">
              Same-day or within-24-hour delivery in eligible Karachi areas will be shown per item
              when vendor products launch.
            </p>
            <div className="upcoming-actions">
              <Link to="/shop" className="solid row">
                Browse current catalogue <Icon name="right" />
              </Link>
              <Link to="/gifting-journey" className="arrow">
                Save an upcoming date in My Gifting Journey <Icon name="upRight" />
              </Link>
            </div>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="empty">
          <p>No items match this occasion filter yet.</p>
          <button className="underline" onClick={() => set({})}>
            Clear filters
          </button>
        </div>
      ) : (
        <Grid items={items} />
      )}
    </section>
  )
}

export function OccasionsPage() {
  return (
    <section className="shop occasions-page">
      <h1>Occasions</h1>
      <p className="shop-lead">
        Start with the moment. Browse gifts grouped by celebration, or save recurring dates in
        your Gifting Journey.
      </p>
      <div className="occasion-grid">
        {occasions.map((o) => (
          <Link key={o.slug} to={occasionPath(o.name)} className="occasion-card">
            <div className="row">
              <h2>{o.name}</h2>
              <Icon name="upRight" />
            </div>
            <p>{o.note}</p>
            <span className="muted">{o.pairings}</span>
          </Link>
        ))}
      </div>
      <div className="journey-callout">
        <p>Want to remember an upcoming birthday, anniversary, or family occasion?</p>
        <Link to="/gifting-journey" className="arrow">
          Open My Gifting Journey <Icon name="upRight" />
        </Link>
      </div>
    </section>
  )
}

export function ProductPage() {
  const { id } = useParams()
  const p = product(id)
  return p ? <ProductView key={id} p={p} /> : <Missing />
}

function ProductView({ p }: { p: Product }) {
  const { open, add } = useOutletContext<Store>()
  const look = outfits.findIndex((ids) => ids.includes(p.id))
  const many = p.sizes.length > 1
  const [size, choose] = useState(many ? '' : p.sizes[0])
  const [giftNote, setGiftNote] = useState('')
  const [error, warn] = useState(false)
  const recipientPath = p.recipient === 'Her' ? '/shop/her' : p.recipient === 'Him' ? '/shop/him' : '/shop/accessories'
  const recipientLabel = p.recipient === 'Her' ? 'Gifts for Her' : p.recipient === 'Him' ? 'Gifts for Him' : 'Accessories'

  return (
    <>
      <div className="product">
        <Gallery
          label={p.name + ' imagery'}
          slides={[
            <Flat p={p} />,
            <Photo frame={p.frame} sizes="(max-width:740px) 100vw,55vw" eager />,
          ]}
        />
        <section>
          <Link className="arrow breadcrumb" to={recipientPath}>
            <Icon name="left" />
            {recipientLabel}
          </Link>
          <h1>{p.name}</h1>
          <div className="row">
            <span>
              {p.category} · {p.color}
            </span>
            <span>{money(p.price)} USD</span>
          </div>
          <p>{p.description}</p>
          {many && (
            <div className="row">
              Sizing
              <button className="underline" onClick={() => open('Size guide')}>
                Fit chart
              </button>
            </div>
          )}
          <div className="sizes" role="group" aria-label="Select size">
            {many
              ? p.sizes.map((s) => (
                  <button
                    key={s}
                    aria-pressed={size === s}
                    onClick={() => {
                      choose(s)
                      warn(false)
                    }}
                  >
                    {s}
                  </button>
                ))
              : 'One size'}
          </div>

          {p.personalizable && (
            <label className="gift-note-field">
              <span>Optional gift note</span>
              <input
                type="text"
                maxLength={140}
                placeholder="Write a short message for the recipient card"
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
              />
            </label>
          )}

          {error && (
            <p className="error" role="alert">
              Pick a size before adding to bag.
            </p>
          )}
          <button
            className="solid row"
            onClick={() => (size ? add(p, size, giftNote.trim()) : warn(true))}
          >
            Place in bag <Icon name="plus" />
          </button>

          <p className="delivery-note">
            {p.sameDayEligible
              ? 'Delivery note: Same-day or within-24-hour delivery may be available for eligible Karachi areas. Final availability is confirmed per order.'
              : 'Delivery note: Standard delivery applies for this placeholder item. Quick delivery eligibility in Karachi varies by product and area.'}
          </p>

          <details>
            <summary>
              Product &amp; gifting details
              <Icon name="plus" />
            </summary>
            <p>{p.detail}</p>
            <p className="muted">
              Suited for: {p.occasions.join(' · ')}. Temporary placeholder item from starter
              catalogue.
            </p>
          </details>
          <button className="service row" onClick={() => open('Shipping & returns')}>
            Karachi delivery &amp; returns
            <Icon name="upRight" />
          </button>
        </section>
      </div>
      <Heading title="Pairs well with" to={'/lookbook#look-' + (Math.max(look, 0) + 1)}>
        See The Gift Edit
      </Heading>
      <Grid items={selectPieces((outfits[look] || []).filter((id) => id !== p.id))} />
    </>
  )
}

export function Checkout() {
  const { lines, total, open } = useOutletContext<Store>()
  const location = useLocation()
  const [reviewed, setReviewed] = useState(false)
  if (!lines.length)
    return (
      <section className="empty">
        <h1>Nothing in your bag</h1>
        <Link to={categoryPath('Shop all')} className="underline">
          Explore gifts
        </Link>
      </section>
    )
  return (
    <section key={location.key} className="checkout">
      <h1>Summary</h1>
      <div>
        <div>
          {lines.map(({ p, size, qty, note }) => (
            <div className="line" key={p.id + size + (note || '')}>
              <Flat p={p} />
              <div>
                <Link to={'/product/' + p.id}>{p.name}</Link>
                <p>
                  {p.color} · {size} · Qty {qty}
                </p>
                {note && <p className="muted">Gift note: “{note}”</p>}
              </div>
              <span>{money(qty * p.price)}</span>
            </div>
          ))}
          <div className="row">
            <button className="underline" onClick={() => open('Bag')}>
              Update bag
            </button>
            <strong>Bag total {money(total)} USD</strong>
          </div>
        </div>
        <article>
          <h2>{reviewed ? 'Walkthrough complete' : 'Order preview'}</h2>
          <p>
            {reviewed
              ? 'Nothing was submitted and no payment was processed. Everything selected remains in your local bag.'
              : 'This storefront is an interactive preview. Payments, vendor fulfilment, and live Karachi delivery routing are not connected yet. Same-day or within-24-hour delivery will apply only to eligible areas and products.'}
          </p>
          {reviewed ? (
            <Link to="/shop" className="solid row">
              Return to catalogue <Icon name="right" />
            </Link>
          ) : (
            <button className="solid row" onClick={() => setReviewed(true)}>
              Finish preview <Icon name="right" />
            </button>
          )}
        </article>
      </div>
    </section>
  )
}
