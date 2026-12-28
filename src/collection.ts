import heroFlowers from './assets/images/kairos_hero_flowers_1798457969698.jpg'
import heroGiftBox from './assets/images/kairos_hero_giftbox_1798457970424.jpg'
import categoryMugs from './assets/images/kairos_category_mugs_1798457971004.jpg'
import posterGiftEdit from './assets/images/kairos_poster_editedit_1798457970931.jpg'
import customWrapping from './assets/images/kairos_custom_wrapping_1798457971405.jpg'
import giftExchange from './assets/images/kairos_gift_exchange_1798457972318.jpg'

/**
 * Local KAIROS bespoke gifting photography (bundled via Vite).
 */
export const kairosMedia = {
  flowers: [
    960,
    1280,
    'Hand-tied crimson, rose, and ivory garden roses wrapped in archival kraft paper with black ribbon',
    heroFlowers,
  ],
  giftbox: [
    960,
    1280,
    'Chalk-white and charcoal linen keepsake gift boxes tied with a vermilion silk ribbon on travertine',
    heroGiftBox,
  ],
  mugs: [
    1200,
    900,
    'Pair of artisanal matte stoneware mugs in ivory and charcoal beside folded linen',
    categoryMugs,
  ],
  giftedit: [
    1200,
    900,
    'Open linen keepsake box with wrapped parcel, vermilion ribbon, brass wax seal, and eucalyptus',
    posterGiftEdit,
  ],
  wrapping: [
    1200,
    900,
    'Gift-wrapping atelier desk with cotton tags, vermilion and black ribbons, brass shears, and parcels',
    customWrapping,
  ],
  exchange: [
    1344,
    768,
    'Two hands exchanging an ivory paper-wrapped gift tied with red ribbon and a fresh white bloom',
    giftExchange,
  ],
} as const

/**
 * Preserved editorial photographs from the template (kept for wearables, add-ons, and inspiration).
 */
export const remotePhotos = {
  fit: [1122, 1402, 'A studio fitting showing tailored vermilion outerwear draped cleanly'],
  records: [1122, 1402, 'Selecting a classic record from a sunlit stack of vinyl sleeves'],
  picnic: [1536, 1024, 'Friends sharing a sunlit afternoon moment together by the water'],
  rally: [1536, 1024, 'An energetic outdoor table-tennis rally in crisp daylight'],
  cobalt: [1122, 1402, 'A cobalt knit, cream sling bag, and flowing satin skirt under a clear sky'],
  pine: [1122, 1402, 'Wearing a moss chore jacket beside a classic cream sedan'],
  ash: [1122, 1402, 'A bright marigold wool scarf trailing behind a tailored charcoal coat'],
  rust: [1122, 1402, 'Sunlight hits a rust corduroy jacket and leather satchel on stone steps'],
  cutting: [1122, 1402, 'Tailor shears, pattern paper, and folded cloth spread across a worktable'],
  swatches: [1536, 1024, 'Sunlit material swatches of indigo twill, cobalt ribbed wool, and vermilion'],
  atelier: [1774, 887, 'Editorial group scene gathered around a long daylight worktable'],
  sol: [1254, 1254, 'A breeze lifts a vermilion collar against an open blue sky'],
  shade: [1254, 1254, 'Standing on a sunlit slope wearing dark acetate sunglasses and leather outerwear'],
  duo: [1774, 887, 'A pair dressed in vermilion and espresso walking through open sunlit grass'],
  pause: [1536, 1024, 'Side by side in espresso leather and textured vermilion outerwear'],
  selvedge: [1122, 1402, 'Deep indigo denim stepping along a warm sunlit trail'],
  breeze: [1122, 1402, 'A silver hoop earring catching crisp light above a vermilion collar'],
  arcade: [1122, 1402, 'A curved chili red leather bag resting over textured vermilion fabric'],
  stride: [1122, 1402, 'Fluid chalk trousers sweeping lightly past tall dry grass'],
  duskfield: [1122, 1402, 'Direct sun grazes an espresso leather jacket under a crisp sky'],
  reflect: [1536, 1024, 'Black acetate sunglasses resting on folded indigo denim'],
  roadside: [1774, 887, 'Moss and rust jackets paired outside beside a cream car'],
  mirror: [1122, 1402, 'Wearing a midnight twill cap leaning casually by an open car door'],
  strap: [1122, 1402, 'A striped sleeve beside rust corduroy and an umber leather satchel'],
  meadow: [1536, 1024, 'Resting on folded canvas wearing cobalt knitwear and cocoa satin'],
  ribbing: [1122, 1402, 'Close texture of heavy cobalt wool ribbing beside draped brown satin'],
  gusts: [1122, 1402, 'A marigold scarf catching wind beside a tailored charcoal coat'],
  ridgeline: [1774, 887, 'Two figures walking the ridge at late afternoon'],
  sit: [1122, 1402, 'Crisp white cotton jersey and deep indigo jeans in dry grass'],
  lean: [1122, 1402, 'A chili red shoulder bag nestled beneath a billowing shell'],
  still: [1536, 1024, 'Black acetate sunglasses catching sunlight atop folded vermilion cloth'],
} as const

export const photos = { ...kairosMedia, ...remotePhotos } as const
export type Frame = keyof typeof photos
export type LocalFrame = keyof typeof kairosMedia

export function isLocalFrame(frame: Frame): frame is LocalFrame {
  return frame in kairosMedia
}

/**
 * Core KAIROS taxonomy — designed so multi-vendor SKUs can be added without redesigning layouts.
 */
export type GiftCategory =
  | 'Flowers'
  | 'Mugs'
  | 'Gift Boxes'
  | 'Accessories'
  | 'Clothing'
  | 'Trending Gifts'

export type RecipientGroup = 'Her' | 'Him' | 'Anyone'

export type Occasion =
  | 'Birthdays'
  | 'Anniversaries'
  | 'Eid'
  | 'Congratulations'
  | 'Weddings'
  | 'Graduations'
  | 'Just Because'

export const occasions: { name: Occasion; slug: string; note: string; pairings: string }[] = [
  {
    name: 'Birthdays',
    slug: 'birthdays',
    note: 'Personal keepsakes, warm wearables, and thoughtful details marked for their day.',
    pairings: 'Popular with flowers, mugs, gift boxes & add-ons',
  },
  {
    name: 'Anniversaries',
    slug: 'anniversaries',
    note: 'Refined pieces and quiet staples chosen to mark shared years and milestones.',
    pairings: 'Popular with bouquets, jewellery, leather goods & boxes',
  },
  {
    name: 'Eid',
    slug: 'eid',
    note: 'Polished garments, celebratory add-ons, and curated gift presentations for family gatherings.',
    pairings: 'Popular with curated hampers, clothing & accessories',
  },
  {
    name: 'Congratulations',
    slug: 'congratulations',
    note: 'Elevated gifts to celebrate promotions, new chapters, and well-earned moments.',
    pairings: 'Popular with keepsake boxes, mugs & leather accessories',
  },
  {
    name: 'Weddings',
    slug: 'weddings',
    note: 'Timeless accessories, tactile wraps, and lasting wardrobe staples for couples.',
    pairings: 'Popular with floral gifts, curated hampers & keepsakes',
  },
  {
    name: 'Graduations',
    slug: 'graduations',
    note: 'Everyday companions and structured pieces built for what comes next.',
    pairings: 'Popular with satchels, knitwear & personalised notes',
  },
  {
    name: 'Just Because',
    slug: 'just-because',
    note: 'Small unprompted gestures — a scarf, sunglasses, or a note sent on an ordinary afternoon.',
    pairings: 'Popular with add-ons, mugs & single-stem flowers',
  },
]

export type CategoryMeta = {
  name: string
  slug: string
  description: string
  frame: Frame
  upcoming?: boolean
}

export const navCategories: CategoryMeta[] = [
  {
    name: 'Shop all',
    slug: '',
    description: 'Browse the full temporary catalogue while vendor collections expand.',
    frame: 'giftbox',
  },
  {
    name: 'Trending Gifts',
    slug: 'trending',
    description: 'Seasonal highlights and newly featured placeholder picks.',
    frame: 'giftedit',
  },
  {
    name: 'Flowers',
    slug: 'flowers',
    description:
      'Hand-tied bouquets, seasonal arrangements, and floral add-ons sourced from local florists.',
    frame: 'flowers',
    upcoming: true,
  },
  {
    name: 'Mugs',
    slug: 'mugs',
    description:
      'Personalised, printed, and stoneware mugs prepared to pair with notes or curated boxes.',
    frame: 'mugs',
    upcoming: true,
  },
  {
    name: 'Gift Boxes',
    slug: 'gift-boxes',
    description:
      'Curated keepsake boxes and multi-item hampers assembled with ribbon and handwritten tags.',
    frame: 'giftbox',
    upcoming: true,
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Jewellery, leather goods, eyewear, scarves, and versatile gift add-ons.',
    frame: 'wrapping',
  },
  {
    name: 'Clothing',
    slug: 'clothing',
    description: 'Selected outerwear, knitwear, and wearable gifts ready to wrap.',
    frame: 'duo',
  },
  {
    name: 'Gifts for Her',
    slug: 'her',
    description: 'Wearable gifts, jewellery, bags, and soft layers curated for her.',
    frame: 'cobalt',
  },
  {
    name: 'Gifts for Him',
    slug: 'him',
    description: 'Tailored jackets, leather satchels, sunglasses, and everyday staples for him.',
    frame: 'rust',
  },
]

export const categories = navCategories.map((c) => c.name)

export const categoryPath = (category: string) => {
  const match = navCategories.find(
    (c) =>
      c.name.toLowerCase() === category.toLowerCase() ||
      c.slug === category.toLowerCase(),
  )
  if (!match) return '/shop'
  return match.slug ? '/shop/' + match.slug : '/shop'
}

export const occasionPath = (occasion: Occasion | string) =>
  '/shop?occasion=' + encodeURIComponent(occasion.toLowerCase().replace(/\s+/g, '-'))

export type Product = {
  id: string
  name: string
  /** Temporary template grouping mapped to Gifts for Her / Him */
  line: 'Women' | 'Men'
  recipient: RecipientGroup
  category: Exclude<GiftCategory, 'Trending Gifts'>
  occasions: Occasion[]
  trending?: boolean
  personalizable?: boolean
  /** Conditional availability flag — delivery is only promised for eligible items & Karachi areas */
  sameDayEligible?: boolean
  /** Reserved for future multi-vendor sourcing data (left undefined on placeholders) */
  vendor?: string
  /** Reserved for future real inventory counts (left undefined on placeholders) */
  stock?: number
  color: string
  price: number
  description: string
  detail: string
  sizes: string[]
  frame: Frame
  tags: string
}

const clothing = ['XS', 'S', 'M', 'L', 'XL']
const accessory = ['One size']

/**
 * TEMPORARY PLACEHOLDER CATALOGUE
 * Preserved directly from the starter template's 24 sample products (no fabricated names, prices,
 * stock quantities, or vendor records). Replace or append vendor SKUs here without changing page layouts.
 */
export const pieces: Product[] = [
  {
    id: 'gust',
    tags: 'red jacket jackets outerwear shell coat gift her',
    name: 'Gust Windbreaker',
    line: 'Women',
    recipient: 'Her',
    category: 'Clothing',
    occasions: ['Birthdays', 'Just Because', 'Graduations'],
    trending: true,
    personalizable: true,
    sameDayEligible: true,
    color: 'Vermilion',
    price: 245,
    description:
      'Generous sleeves taper sharply into snug cuffs. Wear the high funnel neck zipped up or folded wide and flat.',
    detail:
      'Textured crinkled nylon featuring a matching zip and two slant pockets. Cut loose with an elasticized hip hem.',
    sizes: clothing,
    frame: 'sol',
  },
  {
    id: 'shade-glasses',
    tags: 'shades glasses eyewear add-on accessory gift him',
    name: 'Shade Sunglasses',
    line: 'Men',
    recipient: 'Him',
    category: 'Accessories',
    occasions: ['Birthdays', 'Congratulations', 'Just Because', 'Eid'],
    trending: true,
    personalizable: true,
    sameDayEligible: true,
    color: 'Black',
    price: 165,
    description:
      'Slim wraparound geometry accented by fine silver pins at the hinges. Tinted smoke lenses trace the cheekbones.',
    detail: 'Polished black acetate frame with broad temples that narrow toward the ear. 145 mm wide.',
    sizes: accessory,
    frame: 'still',
  },
  {
    id: 'dusk',
    tags: 'brown jacket jackets outerwear bomber coat gift him',
    name: 'Dusk Blouson',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Anniversaries', 'Birthdays', 'Eid'],
    trending: true,
    personalizable: true,
    color: 'Espresso',
    price: 695,
    description:
      'A wide point collar tops a gleaming silver zipper. Low-set shoulders let the supple hide billow slightly at the hem.',
    detail:
      'Supple smooth leather finished with elasticized cuffs, waistband, and two welt pockets. Sized for easy layering.',
    sizes: clothing,
    frame: 'shade',
  },
  {
    id: 'arc',
    tags: 'purse bags handbag add-on accessory gift her',
    name: 'Arc Shoulder Bag',
    line: 'Women',
    recipient: 'Her',
    category: 'Accessories',
    occasions: ['Anniversaries', 'Birthdays', 'Weddings', 'Eid'],
    personalizable: true,
    sameDayEligible: true,
    color: 'Chili red',
    price: 285,
    description:
      'A supple half-moon profile designed to nestle neatly under the arm, suspended from one fluid strap.',
    detail:
      'Smooth leather construction with a top zipper and buckled strap. Measures 31 cm by 22 cm, without strap.',
    sizes: accessory,
    frame: 'lean',
  },
  {
    id: 'pleat',
    tags: 'cream white ivory pants bottoms clothing gift her',
    name: 'Sweep Trousers',
    line: 'Women',
    recipient: 'Her',
    category: 'Clothing',
    occasions: ['Eid', 'Congratulations', 'Birthdays'],
    personalizable: true,
    color: 'Chalk',
    price: 195,
    description:
      'Twin front pleats release cleanly in stride, sending an expansive wide leg straight down from a neat waist.',
    detail: 'Lightweight cotton twill with slant pockets and belt loops. High-waisted and full length.',
    sizes: clothing,
    frame: 'lean',
  },
  {
    id: 'box',
    tags: 'tee tshirt t-shirt shirt tops clothing gift him',
    name: 'Box T-Shirt',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Just Because', 'Birthdays', 'Graduations'],
    personalizable: true,
    sameDayEligible: true,
    color: 'White',
    price: 85,
    description: 'A tidy crew neckline balances the boxy, spacious torso, while sleeves graze the elbow.',
    detail:
      'Soft cotton jersey with a ribbed neckline and clean straight hem. Roomy through chest and shoulders.',
    sizes: clothing,
    frame: 'sit',
  },
  {
    id: 'loop',
    tags: 'hoops jewellery jewelry add-on accessory gift her',
    name: 'Loop Earrings',
    line: 'Women',
    recipient: 'Her',
    category: 'Accessories',
    occasions: ['Birthdays', 'Anniversaries', 'Weddings', 'Eid', 'Just Because'],
    personalizable: true,
    sameDayEligible: true,
    color: 'Silver',
    price: 135,
    description:
      'Plump sculptural hoops that taper smoothly to the post, their high-gloss surface catching every hue.',
    detail:
      'Mirror-polished silver-tone brass with lightweight hollow form and hinged clasps. 35 mm pair.',
    sizes: accessory,
    frame: 'sol',
  },
  {
    id: 'line',
    tags: 'blue pants trousers bottoms clothing gift him',
    name: 'Long Line Jeans',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Birthdays', 'Just Because'],
    personalizable: true,
    color: 'Deep indigo',
    price: 215,
    description:
      'Continuous contrast topstitching traces the full length, finishing in a wide leg that puddles lightly on the shoe.',
    detail:
      'Deep-dyed cotton denim with five-pocket styling and zip fly. Mid-rise with a generous seat and thigh.',
    sizes: clothing,
    frame: 'selvedge',
  },
  {
    id: 'drop',
    name: 'Drop Shoulder Knit',
    price: 295,
    color: 'Cobalt',
    description:
      'Bold vertical ribbing flows down each sleeve into a snug wrist; scrunch the cuffs high so the wool billows near the elbow.',
    detail: 'Chunky ribbed wool knit featuring a soft crew neck, lowered shoulders, and wide hem rib.',
    tags: 'blue sweater jumper knitwear pullover top clothing gift her',
    frame: 'cobalt',
    line: 'Women',
    recipient: 'Her',
    category: 'Clothing',
    occasions: ['Birthdays', 'Anniversaries', 'Eid'],
    trending: true,
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'bank',
    name: 'Bank Chore Jacket',
    price: 310,
    color: 'Moss',
    description:
      'Boxy proportions anchored by three roomy patch pockets—the chest pocket aligns with the second button to hold a folded map.',
    detail: 'Sturdy cotton canvas with a pointed collar, buttoned cuffs, and straight hem for layering.',
    tags: 'green olive coat outerwear jackets workwear clothing gift him',
    frame: 'pine',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Graduations', 'Congratulations', 'Birthdays'],
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'stone',
    name: 'Stone Overcoat',
    price: 595,
    color: 'Charcoal',
    description:
      'Sweeping cleanly from shoulder to mid-calf, this double-breasted silhouette buttons high against brisk gusts or hangs open to reveal layers.',
    detail:
      'Double-breasted wool blend finished with wide lapels and twin flap pockets. Relaxed shape.',
    tags: 'grey gray coat outerwear jackets clothing gift her',
    frame: 'ash',
    line: 'Women',
    recipient: 'Her',
    category: 'Clothing',
    occasions: ['Anniversaries', 'Weddings', 'Congratulations'],
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'track',
    name: 'Track Cord Jacket',
    price: 325,
    color: 'Rust',
    description:
      'Sun glints off every wale of the corduroy in motion, cut to a cropped hem that rests cleanly at the waist.',
    detail: 'Cotton corduroy featuring a front zip, classic point collar, slant pockets, and snug cuffs.',
    tags: 'orange brown jackets outerwear corduroy clothing gift him',
    frame: 'rust',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Birthdays', 'Eid', 'Graduations'],
    trending: true,
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'fold',
    name: 'Fold Carryall',
    price: 160,
    color: 'Natural',
    description:
      'An unstructured canvas tote that molds effortlessly to your side, topped with a wide, coat-friendly strap.',
    detail: 'Raw unbleached cotton canvas with one broad shoulder strap. Measures 43 cm by 33 cm.',
    tags: 'cream white ivory bags tote handbag purse accessory add-on',
    frame: 'cobalt',
    line: 'Women',
    recipient: 'Anyone',
    category: 'Accessories',
    occasions: ['Graduations', 'Just Because', 'Birthdays'],
    personalizable: true,
    sameDayEligible: true,
    sizes: accessory,
  },
  {
    id: 'drift',
    name: 'Drift Carpenters',
    price: 225,
    color: 'Sand',
    description:
      'Borrowing a hammer loop and leg pocket from classic workwear, the roomy cut drops cleanly to stack over the ankle.',
    detail:
      'Cotton canvas detailed with metal rivets, belt loops, and a utility loop. Cut straight at the hip.',
    tags: 'brown tan khaki trousers pants bottoms clothing gift him',
    frame: 'pine',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Just Because', 'Birthdays'],
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'sash',
    name: 'Sash Rib Top',
    price: 125,
    color: 'Ivory',
    description:
      'A gentle rolled collar meets neatly bound armholes—wear it tucked cleanly into jeans or loose above a belt.',
    detail: 'Close-fitting fine ribbed wool, tailored sleeveless with a turnover neck.',
    tags: 'cream white knitwear tank sweater tops clothing gift her',
    frame: 'ash',
    line: 'Women',
    recipient: 'Her',
    category: 'Clothing',
    occasions: ['Just Because', 'Birthdays'],
    personalizable: true,
    sameDayEligible: true,
    sizes: clothing,
  },
  {
    id: 'post',
    name: 'Post Stripe Shirt',
    price: 110,
    color: 'Ink & cream',
    description:
      'Fine nautical stripes carry straight across both sleeves, framed by a clean cream collar.',
    detail: 'Easy-fitting cotton jersey finished with full sleeves and a level hem.',
    tags: 'white blue navy breton tee t-shirt tshirt tops clothing gift him',
    frame: 'rust',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Just Because', 'Birthdays', 'Eid'],
    personalizable: true,
    sameDayEligible: true,
    sizes: clothing,
  },
  {
    id: 'bias',
    name: 'Bias Skirt',
    price: 235,
    color: 'Cocoa',
    description:
      'Fitted neatly at the waist before cascading down in liquid satin, the bias drape flares naturally as you move.',
    detail: 'Bias-cut viscose satin falling to the ankle with a gently flared sweep.',
    tags: 'brown chocolate maxi skirt bottoms clothing gift her',
    frame: 'cobalt',
    line: 'Women',
    recipient: 'Her',
    category: 'Clothing',
    occasions: ['Eid', 'Anniversaries', 'Weddings'],
    trending: true,
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'pilot',
    name: 'Pilot Cap',
    price: 90,
    color: 'Midnight',
    description:
      'Low-profile panels and a gently arched visor shield the eyes, breaking in over time to match your exact shape.',
    detail: 'Six-panel navy cotton twill with embroidered eyelets and a back adjustment strap.',
    tags: 'blue baseball hat hats caps accessory add-on gift him',
    frame: 'pine',
    line: 'Men',
    recipient: 'Anyone',
    category: 'Accessories',
    occasions: ['Just Because', 'Birthdays', 'Graduations'],
    trending: true,
    personalizable: true,
    sameDayEligible: true,
    sizes: accessory,
  },
  {
    id: 'lark',
    name: 'Lark Jeans',
    price: 220,
    color: 'Washed blue',
    description:
      'Sun-faded through the leg with deeper indigo tucked into the seams, anchored by a high rise and straight cut.',
    detail: 'Washed cotton denim with five-pocket trim, belt loops, and zip fly. Full leg length.',
    tags: 'light pants trousers denim bottoms clothing gift her',
    frame: 'ash',
    line: 'Women',
    recipient: 'Her',
    category: 'Clothing',
    occasions: ['Just Because', 'Birthdays'],
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'cut',
    name: 'Cut Sweatpants',
    price: 155,
    color: 'Slate',
    description:
      'Cinch the waistband with a drawstring while straight legs fall cleanly to rest open over your shoes.',
    detail:
      'Loopback cotton jersey finished with dual side pockets and a broad elastic waist. Easy fit.',
    tags: 'grey gray trousers pants joggers bottoms clothing gift him',
    frame: 'rust',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Just Because', 'Birthdays'],
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'flare',
    name: 'Flare Sunglasses',
    price: 175,
    color: 'Tortoise',
    description:
      'Wide oval rims dappled in amber and espresso, paired with warm-toned lenses that echo the frame.',
    detail: 'Mottled acetate silhouette with curved temples and brown tint. 144 mm width.',
    tags: 'shades brown glasses eyewear accessory add-on gift her',
    frame: 'cobalt',
    line: 'Women',
    recipient: 'Her',
    category: 'Accessories',
    occasions: ['Birthdays', 'Anniversaries', 'Just Because', 'Eid'],
    personalizable: true,
    sameDayEligible: true,
    sizes: accessory,
  },
  {
    id: 'roll',
    name: 'Roll Neck Knit',
    price: 275,
    color: 'Cream',
    description:
      'A generous turtleneck folds over twice, while snug ribbed cuffs stay neatly put beneath coats.',
    detail: 'Ribbed wool sweater featuring a folded collar, easy shoulders, and straight cut.',
    tags: 'ivory white pullover sweater turtleneck knitwear jumper tops clothing gift him',
    frame: 'pine',
    line: 'Men',
    recipient: 'Him',
    category: 'Clothing',
    occasions: ['Anniversaries', 'Eid', 'Birthdays'],
    personalizable: true,
    sizes: clothing,
  },
  {
    id: 'twine',
    name: 'Twine Scarf',
    price: 120,
    color: 'Marigold',
    description:
      'An elongated swath of sunny wool tipped with playful fringe—loop it twice and drape a tail back over the shoulder.',
    detail: 'Plush knitted wool finished with twisted tassels. 195 cm by 30 cm.',
    tags: 'gold yellow mustard knitwear scarves accessory add-on gift her',
    frame: 'ash',
    line: 'Women',
    recipient: 'Anyone',
    category: 'Accessories',
    occasions: ['Birthdays', 'Just Because', 'Eid', 'Congratulations'],
    trending: true,
    personalizable: true,
    sameDayEligible: true,
    sizes: accessory,
  },
  {
    id: 'tide',
    name: 'Tide Satchel',
    price: 395,
    color: 'Umber',
    description:
      'Wear the broad strap slung crossbody or casually off one shoulder; twin compact buckles fasten the front flap.',
    detail: 'Rich dark brown leather with an adjustable strap. Measures 36 cm by 26 cm.',
    tags: 'brown bags bag messenger leather accessory add-on gift him',
    frame: 'rust',
    line: 'Men',
    recipient: 'Him',
    category: 'Accessories',
    occasions: ['Graduations', 'Congratulations', 'Anniversaries', 'Birthdays'],
    personalizable: true,
    sameDayEligible: true,
    sizes: accessory,
  },
]

export const outfits = [
  ['gust', 'arc', 'pleat', 'loop'],
  ['dusk', 'box', 'line', 'shade-glasses'],
  ['drop', 'bias', 'fold', 'flare'],
  ['bank', 'drift', 'pilot', 'roll'],
  ['stone', 'sash', 'lark', 'twine'],
  ['track', 'cut', 'post', 'tide'],
]

export const selectPieces = (ids: string[]) => ids.map((id) => product(id)!)
export const trendingPieces = () => pieces.filter((p) => p.trending)
export const product = (id?: string) => pieces.find((p) => p.id === id)
export const money = (n: number) => '$' + n.toLocaleString('en-US')

export function searchPieces(query: string) {
  const terms = query
    .toLowerCase()
    .replaceAll(/['’]s\b/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (!terms.length) return pieces
  return pieces.filter((p) => {
    const words = [
      p.name,
      p.category,
      p.line,
      p.recipient,
      p.recipient === 'Her' ? 'women womens her' : p.recipient === 'Him' ? 'men mens him' : 'unisex anyone her him',
      p.color,
      p.tags,
      p.detail,
      p.occasions.join(' '),
      p.trending ? 'trending new arrived' : '',
      p.sizes.length === 1 ? 'accessories add-ons gifts' : 'clothing wearables',
    ]
      .join(' ')
      .toLowerCase()
      .split(/[^a-z0-9-]+/)
    return terms.every((term) => words.some((word) => word.startsWith(term)))
  })
}
