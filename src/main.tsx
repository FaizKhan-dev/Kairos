import { StrictMode, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  Link,
  Navigate,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from 'react-router-dom'
import { Home, Lookbook } from './editorial'
import { Checkout, Missing, OccasionsPage, ProductPage, Shop } from './store'
import {
  categoryPath,
  money,
  navCategories,
  product,
  searchPieces,
  type Product,
} from './collection'
import {
  formatCountdown,
  formatMonthDay,
  getActiveReminders,
  getUpcomingEvents,
} from './gifting/dates'
import { GiftingJourneyPage } from './gifting/JourneyPage'
import { RecipientDetailPage } from './gifting/RecipientDetail'
import { recipientRepository } from './gifting/repository'
import type {
  AdditionalDate,
  RecipientInput,
  RecipientProfile,
  ReminderPreferences,
} from './gifting/types'
import { Flat, Icon, Wordmark } from './ui'
import './styles.css'
import './editorial.css'
import { useStorefrontMotion, useDrawerMotion } from './motion'
import { About } from './about'

type Panel =
  | 'Search'
  | 'Bag'
  | 'Menu'
  | 'Shop'
  | 'Account'
  | 'Size guide'
  | 'Shipping & returns'
  | 'Privacy'

type Item = { id: string; size: string; qty: number; note?: string }
type Line = Item & { p: Product }

export type Store = {
  open: (name: Panel) => void
  add: (p: Product, size: string, note?: string) => void
  lines: Line[]
  total: number
  recipients: RecipientProfile[]
  reminderPrefs: ReminderPreferences
  storageError: boolean
  addRecipient: (data: RecipientInput) => RecipientProfile
  updateRecipient: (id: string, data: RecipientInput) => void
  deleteRecipient: (id: string) => void
  addImportantDate: (recipientId: string, date: AdditionalDate) => void
  removeImportantDate: (recipientId: string, dateId: string) => void
  dismissReminder: (dedupeKey: string) => void
  updateReminderPrefs: (prefs: ReminderPreferences) => void
}

const bagKey = 'kairos.bag.v1'

function getBag(): Item[] {
  try {
    const raw = JSON.parse(localStorage.getItem(bagKey) || '[]')
    return raw.filter(
      (i: Item) =>
        product(i.id)?.sizes.includes(i.size) && Number.isSafeInteger(i.qty) && i.qty > 0,
    )
  } catch {
    return []
  }
}

function App() {
  const [panel, open] = useState<Panel | null>(null)
  const [bag, setBag] = useState(getBag)
  const [recipients, setRecipients] = useState<RecipientProfile[]>(() =>
    recipientRepository.loadRecipients(),
  )
  const [reminderPrefs, setReminderPrefs] = useState<ReminderPreferences>(() =>
    recipientRepository.loadReminderPrefs(),
  )
  const [storageError, setError] = useState(false)
  const lines = bag.map((i) => ({ ...i, p: product(i.id)! }))
  const total = lines.reduce((n, i) => n + i.qty * i.p.price, 0)
  const count = lines.reduce((n, i) => n + i.qty, 0)
  const location = useLocation()
  useStorefrontMotion(location.pathname)
  const main = useRef<HTMLElement>(null)
  const key = useRef(location.key)

  const upcomingEvents = getUpcomingEvents(recipients)
  const activeReminders = getActiveReminders(upcomingEvents, reminderPrefs)

  useLayoutEffect(() => {
    const path = location.pathname
    const id = path.split('/').at(-1)
    const item = path.startsWith('/product/') ? product(id) : undefined
    const recipient = path.startsWith('/gifting-journey/')
      ? recipients.find((r) => r.id === id)
      : undefined
    const matchedCat = path.startsWith('/shop')
      ? navCategories.find((c) => (c.slug ? '/shop/' + c.slug : '/shop') === path)
      : undefined

    const label =
      item?.name ||
      (recipient ? `${recipient.name} — My Gifting Journey` : undefined) ||
      matchedCat?.name ||
      (
        {
          '/': 'Gifts for Every Moment',
          '/about': 'Our Story',
          '/lookbook': 'The Gift Edit',
          '/occasions': 'Occasions',
          '/gifting-journey': 'My Gifting Journey',
          '/checkout': 'Order preview',
        } as Record<string, string>
      )[path] ||
      'Page missing'

    document.title = label + ' — KAIROS'
    const description =
      item?.description ||
      matchedCat?.description ||
      (path === '/about'
        ? 'Meet KAIROS—our gifting philosophy, multi-vendor curation, presentation craft, and accurate Karachi delivery approach.'
        : path === '/lookbook'
          ? 'The Gift Edit by KAIROS—curated gifting inspiration, seasonal pairings, and keepsake ideas.'
          : path.startsWith('/gifting-journey')
            ? 'Keep track of the important people in your life. Save birthdays, discover personalised gift ideas, and never miss a moment that matters.'
            : 'Discover thoughtful gifts, personalise your choices and make every occasion special with KAIROS.')
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    if (key.current !== location.key) {
      open(null)
      main.current?.focus({ preventScroll: true })
      key.current = location.key
    }
  }, [location, recipients])

  useEffect(() => {
    try {
      localStorage.setItem(bagKey, JSON.stringify(bag))
    } catch {
      setError(true)
    }
  }, [bag])

  useEffect(() => {
    if (!recipientRepository.saveRecipients(recipients)) setError(true)
  }, [recipients])

  useEffect(() => {
    if (!recipientRepository.saveReminderPrefs(reminderPrefs)) setError(true)
  }, [reminderPrefs])

  function add(p: Product, size: string, note = '') {
    const cleanNote = note.trim()
    const index = bag.findIndex(
      (i) => i.id === p.id && i.size === size && (i.note || '') === cleanNote,
    )
    if (index < 0)
      setBag([...bag, { id: p.id, size, qty: 1, ...(cleanNote ? { note: cleanNote } : {}) }])
    else change(index, bag[index].qty + 1)
    open('Bag')
  }

  function change(index: number, qty: number) {
    setBag(bag.map((item, i) => (i === index ? { ...item, qty } : item)).filter((i) => i.qty > 0))
  }

  function addRecipient(data: RecipientInput): RecipientProfile {
    const now = new Date().toISOString()
    const created: RecipientProfile = {
      ...data,
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: now,
      updatedAt: now,
    }
    setRecipients((prev) => [...prev, created])
    return created
  }

  function updateRecipient(id: string, data: RecipientInput) {
    setRecipients((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, ...data, updatedAt: new Date().toISOString() } : r,
      ),
    )
  }

  function deleteRecipient(id: string) {
    setRecipients((prev) => prev.filter((r) => r.id !== id))
    setReminderPrefs((prev) => ({
      ...prev,
      dismissedKeys: prev.dismissedKeys.filter((k) => !k.startsWith(id + ':')),
    }))
  }

  function addImportantDate(recipientId: string, date: AdditionalDate) {
    setRecipients((prev) =>
      prev.map((r) =>
        r.id === recipientId
          ? {
              ...r,
              additionalDates: [...(r.additionalDates || []), date],
              updatedAt: new Date().toISOString(),
            }
          : r,
      ),
    )
  }

  function removeImportantDate(recipientId: string, dateId: string) {
    setRecipients((prev) =>
      prev.map((r) =>
        r.id === recipientId
          ? {
              ...r,
              additionalDates: (r.additionalDates || []).filter((d) => d.id !== dateId),
              updatedAt: new Date().toISOString(),
            }
          : r,
      ),
    )
    setReminderPrefs((prev) => ({
      ...prev,
      dismissedKeys: prev.dismissedKeys.filter((k) => !k.startsWith(`${recipientId}:date-${dateId}:`)),
    }))
  }

  function dismissReminder(dedupeKey: string) {
    setReminderPrefs((prev) =>
      prev.dismissedKeys.includes(dedupeKey)
        ? prev
        : { ...prev, dismissedKeys: [...prev.dismissedKeys, dedupeKey] },
    )
  }

  function updateReminderPrefs(prefs: ReminderPreferences) {
    setReminderPrefs(prefs)
  }

  return (
    <>
      <a className="skip" href="#main">
        Jump to main content
      </a>
      <header>
        <Link to="/" className="mark" aria-label="KAIROS home">
          <img src="/mark.svg" alt="" width="50" height="32" />
        </Link>
        <button className="mobile" onClick={() => open('Menu')}>
          <Icon name="menu" />
          Menu
        </button>
        <nav aria-label="Primary">
          <Link to="/">Home</Link>
          <button aria-expanded={panel === 'Shop'} onClick={() => open('Shop')}>
            Shop <Icon name="plus" />
          </button>
          <Link to="/occasions">Occasions</Link>
          <Link to="/lookbook">Gift Inspiration</Link>
          <Link to="/about">Our Story</Link>
        </nav>
        <div className="header-tools">
          <button className="search" onClick={() => open('Search')} aria-label="Search gifts">
            <Icon name="search" />
            <span>Search</span>
          </button>
          <button
            className="account"
            onClick={() => open('Account')}
            aria-label="Account and My Gifting Journey"
          >
            <Icon name="user" />
            <span>
              Journey{activeReminders.length ? ` (${activeReminders.length})` : ''}
            </span>
          </button>
          <button className="bag" onClick={() => open('Bag')}>
            Bag ({count})
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1} ref={main}>
        <div key={location.pathname} className="page">
          <Outlet
            context={
              {
                open,
                add,
                lines,
                total,
                recipients,
                reminderPrefs,
                storageError,
                addRecipient,
                updateRecipient,
                deleteRecipient,
                addImportantDate,
                removeImportantDate,
                dismissReminder,
                updateReminderPrefs,
              } satisfies Store
            }
          />
        </div>
      </main>
      <footer>
        <div className="foot-top">
          <Link to="/" aria-label="KAIROS home">
            <img src="/mark.svg" alt="" width="60" height="38" />
          </Link>
          <div>
            {navCategories.slice(0, 5).map((c) => (
              <Link key={c.name} to={categoryPath(c.name)}>
                {c.name}
              </Link>
            ))}
          </div>
          <div>
            <Link to="/shop/accessories">Accessories</Link>
            <Link to="/shop/clothing">Clothing</Link>
            <Link to="/shop/her">Gifts for Her</Link>
            <Link to="/shop/him">Gifts for Him</Link>
          </div>
          <div>
            <Link to="/occasions">Occasions</Link>
            <Link to="/lookbook">The Gift Edit</Link>
            <Link to="/gifting-journey">My Gifting Journey</Link>
            <Link to="/about">Our Story</Link>
          </div>
          <div>
            <button onClick={() => open('Size guide')}>Size guide</button>
            <button onClick={() => open('Shipping & returns')}>Delivery &amp; returns</button>
            <button onClick={() => open('Privacy')}>Privacy</button>
          </div>
          <button
            className="arrow"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })
              document.querySelector<HTMLAnchorElement>('.mark')?.focus({ preventScroll: true })
            }}
          >
            Return to top <Icon name="up" />
          </button>
        </div>
        <Link to="/" aria-label="KAIROS home">
          <Wordmark />
        </Link>
        <div className="row">
          <span>KAIROS · Gifts for Every Moment · Sample storefront preview</span>
          <span>Karachi delivery (eligible areas &amp; items)</span>
        </div>
      </footer>
      {panel && (
        <Drawer
          key={panel}
          title={panel === 'Account' ? 'My Gifting Journey' : panel}
          placement={panel === 'Shop' ? 'top' : 'right'}
          close={() => open(null)}
        >
          {panel === 'Search' ? (
            <Search />
          ) : panel === 'Account' ? (
            <div className="information">
              <p>
                Track upcoming birthdays and important dates for the people you care about. Profiles
                are currently stored locally in this browser until customer authentication and a
                database are connected.
              </p>
              {activeReminders.length > 0 && (
                <div className="drawer-journey-list">
                  <strong>Active reminders ({activeReminders.length})</strong>
                  {activeReminders.slice(0, 3).map((rem) => (
                    <div className="drawer-journey-item" key={rem.dedupeKey}>
                      <p>{rem.message}</p>
                      <Link className="underline" to={`/gifting-journey/${rem.event.recipientId}`}>
                        Explore gift ideas
                      </Link>
                    </div>
                  ))}
                </div>
              )}
              {upcomingEvents.length === 0 ? (
                <p className="muted">No saved recipients yet.</p>
              ) : (
                <div className="drawer-journey-list">
                  <strong>Upcoming occasions</strong>
                  {upcomingEvents.slice(0, 5).map((ev) => (
                    <div className="drawer-journey-item" key={`${ev.recipientId}-${ev.key}`}>
                      <div className="row">
                        <Link to={`/gifting-journey/${ev.recipientId}`}>
                          <strong>{ev.recipientName}</strong>
                        </Link>
                        <span className="countdown">{formatCountdown(ev.daysLeft)}</span>
                      </div>
                      <p className="muted">
                        {ev.relationship} · {ev.label} · {formatMonthDay(ev.nextDate)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <Link to="/gifting-journey" className="solid row">
                Open My Gifting Journey <Icon name="right" />
              </Link>
            </div>
          ) : panel === 'Bag' ? (
            <>
              {storageError && (
                <p role="alert">Browser storage is blocked. Saved items will clear on page reload.</p>
              )}
              {lines.length === 0 ? (
                <div className="bag-empty">
                  <p>Your bag has no items.</p>
                  <Link to="/shop" className="solid row">
                    Explore gifts <Icon name="right" />
                  </Link>
                </div>
              ) : (
                <>
                  <div className="bag-lines">
                    {lines.map(({ p, qty, size, note }, i) => (
                      <div className="line" key={p.id + size + (note || '')}>
                        <Link to={'/product/' + p.id}>
                          <Flat p={p} />
                        </Link>
                        <div>
                          <Link to={'/product/' + p.id}>{p.name}</Link>
                          <p>
                            {p.color} · {size}
                          </p>
                          {note && <p className="bag-note">Note: “{note}”</p>}
                          <div className="stepper">
                            <button
                              aria-label={'Decrease ' + p.name + ' quantity'}
                              disabled={qty === 1}
                              onClick={() => change(i, qty - 1)}
                            >
                              <Icon name="minus" />
                            </button>
                            <span aria-live="polite">{qty}</span>
                            <button
                              aria-label={'Increase ' + p.name + ' quantity'}
                              onClick={() => change(i, qty + 1)}
                            >
                              <Icon name="plus" />
                            </button>
                          </div>
                        </div>
                        <div>
                          {money(qty * p.price)}
                          <button className="underline" onClick={() => change(i, 0)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="subtotal">
                    <div className="row" aria-live="polite">
                      Subtotal <span>{money(total)} USD</span>
                    </div>
                    <Link className="solid row" to="/checkout">
                      Preview checkout <Icon name="right" />
                    </Link>
                    <button className="underline" onClick={() => open(null)}>
                      Keep exploring
                    </button>
                  </div>
                </>
              )}
            </>
          ) : panel === 'Shop' || panel === 'Menu' ? (
            <nav className="menu" aria-label="Browse">
              {navCategories.map((c) => (
                <Link key={c.name} className="row" to={categoryPath(c.name)}>
                  <span>
                    {c.name}
                    {c.upcoming && <em className="menu-sub"> · Coming soon</em>}
                  </span>
                  <Icon name="upRight" />
                </Link>
              ))}
              {panel === 'Menu' && (
                <>
                  <Link to="/occasions">Occasions</Link>
                  <Link to="/lookbook">Gift Inspiration</Link>
                  <Link to="/gifting-journey">My Gifting Journey</Link>
                  <Link to="/about">Our Story</Link>
                </>
              )}
            </nav>
          ) : panel === 'Size guide' ? (
            <div className="information">
              <p>
                Measure in centimeters before ordering wearable gifts. Choose tops and outerwear by
                chest width, and trousers by waist.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Chest</th>
                    <th>Waist</th>
                  </tr>
                </thead>
                <tbody>
                  {['XS', 'S', 'M', 'L', 'XL'].map((s, i) => (
                    <tr key={s}>
                      <th>{s}</th>
                      <td>
                        {80 + i * 8}–{87 + i * 8}
                      </td>
                      <td>
                        {60 + i * 8}–{67 + i * 8}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Between sizes? Size up for an easier drape. All accessories come in one size.
              </p>
            </div>
          ) : panel === 'Privacy' ? (
            <div className="information">
              <p>
                Your shopping bag and My Gifting Journey entries stay saved locally in your browser.
                We never collect a recipient&rsquo;s email address and never send messages directly
                to recipients.
              </p>
              <p>
                Delete any saved recipient at any time, or clear browser site data to remove every
                entry. No external analytics or payment processing is active in this preview.
              </p>
            </div>
          ) : (
            <div className="information">
              <p>
                KAIROS aims to offer same-day or within-24-hour delivery in eligible Karachi areas
                and for eligible products. Instant or same-day delivery is never guaranteed across
                every item unconditionally.
              </p>
              <p>
                Because this storefront is currently a preview with temporary placeholder items,
                live payments, vendor dispatch, and returns processing are disabled.
              </p>
            </div>
          )}
        </Drawer>
      )}
      <ScrollRestoration />
    </>
  )
}

function Drawer({
  title,
  placement = 'right',
  close,
  children,
}: {
  title: string
  placement?: 'right' | 'top'
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector('input')?.focus()
    return () => dialog.close()
  }, [])
  useDrawerMotion(ref, placement)
  return (
    <dialog
      ref={ref}
      className={placement === 'top' ? 'drawer-top' : undefined}
      aria-labelledby="drawer-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="drawer">
        <div className="row drawer-title">
          <h2 id="drawer-title">{title}</h2>
          <button aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function Search() {
  const [query, set] = useState('')
  const matches = searchPieces(query)
  return (
    <>
      <input
        type="search"
        placeholder="Search gifts, occasions, or colors"
        aria-label="Search gifts, occasions, or colors"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <p role="status">
        {!query
          ? 'Current catalogue (temporary sample items)'
          : matches.length
            ? matches.length + (matches.length === 1 ? ' match' : ' matches')
            : 'No matches yet. Try “birthday”, “eid”, “scarf”, or “her”.'}
      </p>
      {matches.map((p) => (
        <Link className="line result" key={p.id} to={'/product/' + p.id}>
          <Flat p={p} />
          <div>
            {p.name}
            <p>
              {p.category} · {p.color}
            </p>
          </div>
          <span>{money(p.price)}</span>
        </Link>
      ))}
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'shop/:category?', element: <Shop /> },
      { path: 'occasions', element: <OccasionsPage /> },
      { path: 'gifting-journey', element: <GiftingJourneyPage /> },
      { path: 'gifting-journey/:id', element: <RecipientDetailPage /> },
      { path: 'journey', element: <Navigate to="/gifting-journey" replace /> },
      { path: 'product/:id', element: <ProductPage /> },
      { path: 'lookbook', element: <Lookbook /> },
      { path: 'about', element: <About /> },
      { path: 'checkout', element: <Checkout /> },
      { path: '*', element: <Missing /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
