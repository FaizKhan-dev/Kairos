import { Link } from 'react-router-dom'
import { Gallery, Icon, Photo } from './ui'

const chapters = [
  [
    '01',
    'Built around the right moment',
    'Kairos means the opportune moment—the exact point when a small gesture carries real weight. We created KAIROS to make choosing, personalising, and sending thoughtful gifts feel calm and deliberate rather than rushed.',
    'Instead of browsing an endless noisy marketplace, every category and occasion edit narrows the search down to objects worth giving.',
  ],
  [
    '02',
    'Multi-vendor curation',
    'KAIROS works across multiple trusted vendors rather than locking itself into a single static warehouse. That lets us bring together flowers, personalised mugs, curated gift boxes, jewellery, accessories, and wearable staples as seasons change.',
    'As new vendor partnerships go live, fresh seasonal collections and gift combinations slot directly into the storefront.',
  ],
  [
    '03',
    'Designed to grow with you',
    'Gifting rarely happens only once. Our upcoming Gifting Journey lets you keep profiles of loved ones, record important dates, and receive timely suggestions before a birthday, anniversary, or family celebration sneaks past.',
    'You can already try the local preview of Gifting Journey right in your browser today.',
  ],
]

const presentation = [
  [
    'Paper & ribbon',
    'Thoughtful packaging turns everyday objects into keepsakes. Crisp unbleached archival papers, structured linen boxes, and restrained vermilion or black grosgrain ribbons create a calm, recognisable unboxing experience.',
    'Presentation options expand as gift box and vendor partnerships are finalised.',
  ],
  [
    'Personal notes',
    'A short line written specifically for the recipient often outlasts the wrapping. Eligible items on KAIROS already allow attaching a gift message directly from the product page.',
    'Your message stays saved with the item through the bag and checkout preview.',
  ],
  [
    'Honest delivery',
    'Timing matters in gifting, so accuracy matters too. We aim to support same-day or within-24-hour delivery in eligible Karachi areas for eligible products—and never promise instant delivery where vendor prep or distance requires more time.',
    'Eligibility is always clearly communicated per product and confirmed at checkout.',
  ],
]

export function About() {
  return (
    <div className="about">
      <h1>
        Our Story
        <svg aria-hidden="true" viewBox="0 0 48 48">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M22 1h4v14h-4z" transform={`rotate(${i * 30} 24 24)`} />
          ))}
        </svg>
      </h1>
      <nav className="contents" aria-label="About sections">
        <a href="#philosophy">Philosophy</a>
        <a href="#how-it-works">How it works</a>
        <a href="#presentation">Presentation</a>
        <a href="#delivery">Delivery</a>
      </nav>
      <div className="about-lead">
        <Gallery
          label="KAIROS gifting atelier"
          slides={[
            <Photo key="flowers" frame="flowers" sizes="(max-width:740px) 100vw, 50vw" eager />,
            <Photo key="giftbox" frame="giftbox" sizes="(max-width:740px) 100vw, 50vw" eager />,
            <Photo key="wrapping" frame="wrapping" sizes="(max-width:740px) 100vw, 50vw" eager />,
          ]}
        />
        <article>
          <h2>Gifts for every moment—thoughtfully chosen and personal from the start.</h2>
          <p>
            KAIROS is a modern gifting destination created to help people find meaningful gifts,
            personalise the details, and send them at the right time.
          </p>
          <p>
            Our catalogue brings together floral gifts, personalised mugs, curated gift boxes,
            accessories, and wearables from multiple vendors—presented cleanly with none of the
            clutter of a typical marketplace.
          </p>
        </article>
      </div>

      <section className="history" id="philosophy">
        <p className="pull">
          A good gift feels chosen for one person, not pulled from a crowded aisle.
        </p>
        <div className="chapter-columns">
          {chapters.map(([num, title, copy, ending]) => (
            <article key={num}>
              <time>{num}</time>
              <h3>{title}</h3>
              <p>{copy}</p>
              <p>{ending}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="making" id="how-it-works">
        <div className="chapter-label">
          <h2>How it works</h2>
        </div>
        <div className="workbench">
          <figure>
            <Photo frame="wrapping" sizes="(max-width:740px) 85vw, 44vw" />
            <Photo frame="giftbox" sizes="(max-width:740px) 38vw, 21vw" />
            <figcaption>Curated wrapping desk and structured keepsake boxes</figcaption>
          </figure>
          <div>
            <article>
              <h3>01. Discover by category or occasion</h3>
              <p>
                Browse Flowers, Mugs, Gift Boxes, Accessories, Clothing, or filter directly by
                Birthdays, Anniversaries, Eid, Weddings, Graduations, Congratulations, and Just
                Because.
              </p>
            </article>
            <article>
              <h3>02. Personalise the details</h3>
              <p>
                Include a personal message for the recipient directly on eligible products. Custom
                gift box combinations and saved recipient preferences are next on our roadmap.
              </p>
            </article>
            <article>
              <h3>03. Deliver on time</h3>
              <p>
                Eligible items heading to eligible Karachi neighbourhoods qualify for same-day or
                within-24-hour delivery once live fulfilment launches. Availability is always shown
                transparently.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="materials wide" id="presentation">
        <div className="chapter-label">
          <h2>Presentation &amp; craft</h2>
        </div>
        <Photo frame="giftedit" sizes="100vw" />
        <div className="cloth-notes">
          {presentation.map(([name, first, second]) => (
            <article key={name}>
              <h3>{name}</h3>
              <p>{first}</p>
              <div>
                <p>{second}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="team" id="delivery">
        <div className="chapter-label">
          <h2>Quick delivery, clearly stated</h2>
        </div>
        <figure>
          <Photo frame="exchange" sizes="100vw" />
        </figure>
        <div className="delivery-grid">
          <article>
            <h3>Same-day &amp; 24-hour options</h3>
            <p>
              Designed for eligible Karachi areas and eligible vendor items—never promised across
              every product unconditionally.
            </p>
          </article>
          <article>
            <h3>Gifting Journey</h3>
            <p>
              Keep upcoming birthdays and anniversaries saved locally right now while full reminder
              notifications and personalised suggestions are built out.
            </p>
            <Link className="arrow" to="/gifting-journey">
              Open My Gifting Journey <Icon name="upRight" />
            </Link>
          </article>
        </div>
      </section>
    </div>
  )
}
