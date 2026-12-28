import { Link } from 'react-router-dom'
import {
  categoryPath,
  money,
  occasionPath,
  occasions,
  product,
  selectPieces,
  trendingPieces,
} from './collection'
import { Grid, Heading, Icon, Photo, Wordmark } from './ui'

const homeCategories = [
  { name: 'Flowers', to: '/shop/flowers', note: 'Bouquets & florals' },
  { name: 'Mugs', to: '/shop/mugs', note: 'Personalised & stoneware' },
  { name: 'Gift Boxes', to: '/shop/gift-boxes', note: 'Curated keepsake hampers' },
  { name: 'Accessories', to: '/shop/accessories', note: 'Jewellery & gift add-ons' },
  { name: 'Clothing', to: '/shop/clothing', note: 'Selected wearables' },
  { name: 'Gifts for Her', to: '/shop/her', note: 'Thoughtful picks for her' },
  { name: 'Gifts for Him', to: '/shop/him', note: 'Refined staples for him' },
  { name: 'Trending Gifts', to: '/shop/trending', note: 'New & seasonal finds' },
] as const

export function Home() {
  return (
    <>
      <section className="cover">
        <h1>
          <Wordmark />
        </h1>
        <div className="cover-intro">
          <p className="cover-headline">Make Every Moment Worth Gifting.</p>
          <p className="cover-copy">
            Discover thoughtful gifts, personalise your choices and make every occasion special
            with KAIROS.
          </p>
          <div className="cover-actions">
            <Link to="/shop" className="cover-cta primary">
              Explore Gifts <Icon name="upRight" />
            </Link>
            <Link to="/gifting-journey" className="cover-cta secondary underline">
              Find the Perfect Gift
            </Link>
          </div>
        </div>
        <div className="pair">
          <Link to="/shop/flowers" className="portrait" aria-label="Shop Flowers">
            <Photo frame="flowers" sizes="(max-width: 640px) 100vw, 50vw" eager />
            <div className="category">
              Flowers
              <Icon name="upRight" stroke={2.6} />
            </div>
          </Link>
          <Link to="/shop/gift-boxes" className="portrait" aria-label="Shop Gift Boxes">
            <Photo frame="giftbox" sizes="(max-width: 640px) 100vw, 50vw" eager />
            <div className="category">
              Gift Boxes
              <Icon name="upRight" stroke={2.6} />
            </div>
          </Link>
        </div>
        <div className="caption row">
          <span>Gifts for Every Moment</span>
          <Link to="/lookbook" className="arrow">
            The Gift Edit <Icon name="upRight" />
          </Link>
        </div>
      </section>

      <section className="selection">
        <Heading title="New & Trending" to="/shop/trending">
          View all
        </Heading>
        <Grid items={trendingPieces()} />
      </section>

      <section className="category-index" aria-label="Shop by category">
        <Heading title="Shop by category" to="/shop">
          Full catalogue
        </Heading>
        <div className="index-grid">
          <Link to="/shop/mugs" className="index-feature">
            <Photo frame="mugs" sizes="(max-width: 740px) 100vw, 42vw" />
            <div className="row">
              <strong>Mugs &amp; Keepsakes</strong>
              <Icon name="upRight" />
            </div>
            <span className="muted">Personalised and stoneware designs — vendor lineup coming soon</span>
          </Link>
          <div className="index-list">
            {homeCategories.map((c) => (
              <Link key={c.name} to={c.to} className="index-row">
                <span>{c.name}</span>
                <span className="muted">{c.note}</span>
                <Icon name="upRight" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="poster wide">
        <div className="poster-type">
          <span>Gift</span>
          <span>Edit</span>
          <Link className="arrow" to="/lookbook">
            Browse The Gift Edit <Icon name="upRight" />
          </Link>
        </div>
        <Link className="film" to="/lookbook" aria-label="Open The Gift Edit">
          <Photo frame="giftedit" sizes="(max-width: 740px) 100vw, 62vw" />
        </Link>
      </section>

      <Picks />

      <section className="occasion-band" aria-label="Shop by occasion">
        <Heading title="Shop by occasion" to="/occasions">
          All occasions
        </Heading>
        <div className="occasion-list">
          {occasions.map((o) => (
            <Link key={o.slug} to={occasionPath(o.name)} className="occasion-row">
              <strong>{o.name}</strong>
              <span className="muted">{o.pairings}</span>
              <Icon name="upRight" />
            </Link>
          ))}
        </div>
      </section>

      <section className="accessories">
        <Link className="film" to="/shop/accessories" aria-label="Explore personalised gifts and add-ons">
          <Photo frame="wrapping" sizes="(max-width:740px) 100vw, 55vw" />
        </Link>
        <div>
          <h2>Thoughtful add-ons &amp; personal notes</h2>
          <p>
            Pair a gift note, ribbon wrap, or sculptural accessory with any order. Same-day or
            within-24-hour delivery is available in eligible Karachi areas for eligible items.
          </p>
          <Link className="arrow" to="/shop/accessories">
            View gift add-ons <Icon name="upRight" />
          </Link>
        </div>
      </section>
      <Grid items={selectPieces(['arc', 'flare', 'loop', 'tide'])} />

      <JourneyIntro />
    </>
  )
}

export function Lookbook() {
  return (
    <div className="book">
      <div className="row">
        <h1>The Gift Edit</h1>
        <p>
          Gift Inspiration
          <br />
          Seasonal Notes
        </p>
      </div>
      <Photo frame="exchange" sizes="100vw" eager />
      <div className="spreads">
        <div className="triptych" id="look-1">
          <Photo frame="flowers" sizes="33vw" />
          <Photo frame="giftbox" sizes="33vw" />
          <Photo frame="mugs" sizes="33vw" />
        </div>

        <div className="noon" id="look-2">
          <div className="noon-copy">
            <p className="book-display">Thoughtful objects, tied for the moment they arrive.</p>
            <figure>
              <Photo frame="wrapping" sizes="(max-width: 600px) 39vw, 24vw" />
              <figcaption>Cotton tags, clean creases, and notes written for one person.</figcaption>
            </figure>
          </div>
          <Photo frame="giftedit" sizes="(max-width: 600px) 56vw, 49vw" />
        </div>

        <div className="road">
          <Photo frame="roadside" sizes="100vw" />
          <div className="window" id="look-4">
            <Photo frame="mirror" sizes="(max-width: 600px) 48vw, 33vw" />
          </div>
          <p className="book-note">
            Good gifting begins well before the ribbon is tied—with noticing what someone reaches
            for every day, from quiet neutral accessories to generous seasonal layers.
          </p>
          <div className="cord" id="look-6">
            <Photo frame="strap" sizes="(max-width: 600px) 40vw, 25vw" />
          </div>
        </div>

        <div className="grass" id="look-3">
          <Photo frame="meadow" sizes="(max-width: 600px) 96vw, 65vw" />
          <Photo frame="ribbing" sizes="(max-width: 600px) 42vw, 33vw" />
          <p className="book-note">
            Pair a wearable staple with a handwritten tag, a ceramic mug, or a small floral stem to
            turn a single item into a complete keepsake.
          </p>
        </div>

        <div className="return" id="look-5">
          <p className="book-display">Choose simply. Wrap with care.</p>
          <Photo frame="gusts" sizes="(max-width: 600px) 62vw, 42vw" />
        </div>

        <Photo frame="ridgeline" sizes="100vw" />
      </div>
      <Link className="closing-link row" to={categoryPath('Shop all')}>
        Explore the catalogue
        <Icon name="upRight" />
      </Link>
    </div>
  )
}

const picks = [
  [
    'arc',
    'A compact leather silhouette built for celebrations and milestone birthdays—add a personal note directly on the product page.',
  ],
  [
    'loop',
    'Mirror-polished hoops that travel easily as a standalone gesture or tuck neatly into a curated keepsake gift box.',
  ],
  [
    'twine',
    'Bright marigold wool that feels unprompted and warm—easy to wrap for birthdays, Eid visits, or Just Because moments.',
  ],
  [
    'tide',
    'Structured dark umber leather suited for graduations, promotions, and thoughtful milestone gifts meant to last.',
  ],
]

function Picks() {
  return (
    <section className="picks" aria-label="Curated gifting picks">
      <div className="pick-title row">
        <h2>Curated picks</h2>
      </div>
      <div className="pick-grid">
        {picks.map(([slug, reason]) => {
          const item = product(slug)!
          return (
            <Link key={slug} className="pick-box" to={'/product/' + slug}>
              <div className="pick-media">
                <Photo frame={item.frame} sizes="(max-width:560px) 100vw, (max-width:1000px) 50vw, 25vw" />
              </div>
              <div className="pick-body">
                <strong>{item.name}</strong>
                <p>{reason}</p>
                <span className="arrow">
                  View gift · {money(item.price)} <Icon name="upRight" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

function JourneyIntro() {
  return (
    <section className="studio-intro wide">
      <div>
        <h2>
          Never miss a moment
          <br />
          that matters.
        </h2>
        <p>
          Your loved ones have special days worth remembering. Save their birthdays, discover
          gifts they&rsquo;ll love and let KAIROS help you prepare for every moment.
        </p>
        <div className="intro-links">
          <Link className="cover-cta primary" to="/gifting-journey">
            Start Your Gifting Journey <Icon name="upRight" />
          </Link>
          <Link className="arrow" to="/about">
            Read Our Story <Icon name="upRight" />
          </Link>
        </div>
      </div>
      <Link className="film" to="/gifting-journey" aria-label="Start Your Gifting Journey">
        <Photo frame="exchange" sizes="(max-width:740px) 100vw,55vw" />
      </Link>
    </section>
  )
}
