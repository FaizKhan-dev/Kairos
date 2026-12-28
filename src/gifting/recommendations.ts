import { pieces, trendingPieces, type Occasion, type Product } from '../collection'
import { getAgeGroup, getCurrentAge } from './dates'
import type {
  CategoryRecommendation,
  GiftRecommendation,
  RecipientProfile,
  RecommendationResult,
} from './types'

/**
 * Deterministic, rule-based gift recommendation engine.
 * Scores the existing KAIROS catalogue without inventing products, prices, or stock.
 */
export function getRecommendationsForRecipient(
  recipient: RecipientProfile,
  occasion: Occasion = 'Birthdays',
  limit = 8,
): RecommendationResult {
  const age = getCurrentAge(recipient.birthday)
  const ageGroup = getAgeGroup(age)
  const hasOptionalPrefs =
    recipient.interests.length > 0 ||
    recipient.giftPreferences.length > 0 ||
    recipient.giftingStyle.length > 0 ||
    recipient.notes.trim().length > 0

  const noteTokens = recipient.notes
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3)

  const scored: GiftRecommendation[] = pieces.map((p) => {
    let score = 0
    const reasons: string[] = []

    // 1. Gender / recipient alignment
    if (recipient.gender === 'Female') {
      if (p.recipient === 'Her') {
        score += 24
        reasons.push('Curated for her')
      } else if (p.recipient === 'Anyone') {
        score += 18
      } else {
        score -= 10
      }
    } else if (recipient.gender === 'Male') {
      if (p.recipient === 'Him') {
        score += 24
        reasons.push('Curated for him')
      } else if (p.recipient === 'Anyone') {
        score += 18
      } else {
        score -= 10
      }
    } else {
      // Non-binary or prefer not to say: reward versatile & unisex pieces cleanly
      if (p.recipient === 'Anyone') {
        score += 18
        reasons.push('Versatile fit')
      } else {
        score += 10
      }
    }

    // 2. Occasion match
    if (p.occasions.includes(occasion)) {
      score += 16
      reasons.push(`Suited for ${occasion}`)
    }

    // 3. Gift preferences
    const pText = `${p.name} ${p.color} ${p.tags} ${p.detail} ${p.description}`.toLowerCase()
    if (recipient.giftPreferences.includes('Clothing') && p.category === 'Clothing') {
      score += 20
      addReason(reasons, 'Matches clothing preference')
    }
    if (recipient.giftPreferences.includes('Accessories') && p.category === 'Accessories') {
      score += 20
      addReason(reasons, 'Matches accessory preference')
    }
    if (
      recipient.giftPreferences.includes('Jewellery') &&
      (pText.includes('earring') || pText.includes('jewel') || pText.includes('silver'))
    ) {
      score += 26
      addReason(reasons, 'Matches jewellery preference')
    }
    if (
      recipient.giftPreferences.includes('Bags & leather') &&
      (pText.includes('bag') || pText.includes('satchel') || pText.includes('leather') || pText.includes('tote'))
    ) {
      score += 26
      addReason(reasons, 'Matches bags & leather preference')
    }

    // 4. Interests & hobbies
    if (recipient.interests.includes('Fashion & style')) {
      if (p.trending || p.category === 'Clothing' || p.category === 'Accessories') {
        score += 14
        addReason(reasons, 'Fits fashion & style interest')
      }
    }
    if (recipient.interests.includes('Travel & outdoors')) {
      if (
        pText.includes('jacket') ||
        pText.includes('windbreaker') ||
        pText.includes('sunglass') ||
        pText.includes('cap') ||
        pText.includes('tote') ||
        pText.includes('satchel')
      ) {
        score += 15
        addReason(reasons, 'Built for travel & outdoors')
      }
    }
    if (recipient.interests.includes('Work & desk setup') || recipient.interests.includes('Reading & writing')) {
      if (pText.includes('satchel') || pText.includes('carryall') || pText.includes('chore') || pText.includes('pocket')) {
        score += 12
        addReason(reasons, 'Useful for everyday carry')
      }
    }
    if (recipient.interests.includes('Art & design') || recipient.interests.includes('Photography')) {
      if (pText.includes('sculptural') || pText.includes('minimal') || pText.includes('acetate') || pText.includes('satin')) {
        score += 10
        addReason(reasons, 'Appeals to design-minded tastes')
      }
    }
    if (recipient.interests.includes('Wellness & self-care')) {
      if (pText.includes('wool') || pText.includes('scarf') || pText.includes('knit') || pText.includes('cotton')) {
        score += 9
        addReason(reasons, 'Soft, tactile comfort')
      }
    }

    // 5. Gifting style / personality
    if (recipient.giftingStyle.includes('Minimalist')) {
      if (['black', 'white', 'chalk', 'ivory', 'charcoal', 'slate', 'cream', 'natural'].some((c) => p.color.toLowerCase().includes(c))) {
        score += 11
        addReason(reasons, 'Minimalist neutral tone')
      }
    }
    if (recipient.giftingStyle.includes('Classic') || recipient.giftingStyle.includes('Elegant')) {
      if (
        pText.includes('coat') ||
        pText.includes('wool') ||
        pText.includes('leather') ||
        pText.includes('satin') ||
        pText.includes('silver') ||
        pText.includes('pleat')
      ) {
        score += 11
        addReason(reasons, 'Timeless classic profile')
      }
    }
    if (recipient.giftingStyle.includes('Practical')) {
      if (pText.includes('tote') || pText.includes('satchel') || pText.includes('jacket') || pText.includes('cap') || pText.includes('jeans')) {
        score += 10
        addReason(reasons, 'Practical everyday piece')
      }
    }
    if (recipient.giftingStyle.includes('Bold & expressive') || recipient.giftingStyle.includes('Creative')) {
      if (['vermilion', 'chili', 'cobalt', 'marigold', 'rust'].some((c) => p.color.toLowerCase().includes(c))) {
        score += 12
        addReason(reasons, 'Expressive seasonal color')
      }
    }
    if (recipient.giftingStyle.includes('Sentimental')) {
      if (p.category === 'Accessories') {
        score += 8
        addReason(reasons, 'Easy to keep & pair with a note')
      }
    }

    // 6. Relationship & age group signals
    if ((recipient.relationship === 'Partner' || recipient.relationship === 'Spouse') && p.price >= 165) {
      score += 6
    }
    if (recipient.relationship === 'Colleague' || recipient.relationship === 'Mentor') {
      if (p.category === 'Accessories' || p.price <= 220) {
        score += 10
        addReason(reasons, 'Appropriate for a colleague')
      }
    }
    if ((recipient.relationship === 'Mother' || recipient.relationship === 'Father') && p.price >= 120) {
      if (pText.includes('scarf') || pText.includes('coat') || pText.includes('knit') || pText.includes('leather') || pText.includes('earring')) {
        score += 8
      }
    }
    if (ageGroup === 'young-adult' && (pText.includes('cap') || pText.includes('tee') || pText.includes('sunglass') || pText.includes('sweatpants'))) {
      score += 6
    }
    if (ageGroup === 'mature' && (pText.includes('scarf') || pText.includes('coat') || pText.includes('knit') || pText.includes('satchel'))) {
      score += 6
    }

    // 7. Note keyword matching
    const matchedNote = noteTokens.find((t) => pText.includes(t))
    if (matchedNote) {
      score += 15
      addReason(reasons, `Matches note “${matchedNote}”`)
    }

    // 8. Slight nudge for trending & Karachi same-day-eligible placeholders
    if (p.trending) score += 4
    if (p.sameDayEligible) score += 2

    return { product: p, score, reasons: reasons.slice(0, 2) }
  })

  // Category-level recommendations for upcoming vendor categories (never fabricate fake products!)
  const categories: CategoryRecommendation[] = []
  const wantsFlowers =
    recipient.giftPreferences.includes('Flowers') ||
    recipient.interests.includes('Flowers & plants') ||
    recipient.giftingStyle.includes('Sentimental') ||
    recipient.relationship === 'Mother' ||
    recipient.relationship === 'Partner' ||
    recipient.relationship === 'Spouse'
  if (wantsFlowers) {
    categories.push({
      category: 'Flowers',
      to: '/shop/flowers',
      reason: recipient.giftPreferences.includes('Flowers')
        ? 'Directly matches saved preference for flowers.'
        : 'A thoughtful pairing for birthdays, anniversaries, and warm gestures.',
      upcoming: true,
    })
  }

  const wantsMugs =
    recipient.giftPreferences.includes('Mugs') ||
    recipient.interests.includes('Coffee & tea') ||
    recipient.interests.includes('Work & desk setup') ||
    recipient.relationship === 'Colleague' ||
    recipient.relationship === 'Friend'
  if (wantsMugs) {
    categories.push({
      category: 'Mugs',
      to: '/shop/mugs',
      reason: recipient.interests.includes('Coffee & tea')
        ? 'Suggested for their coffee & tea interest.'
        : 'Ideal for personalised, everyday desk or home keepsakes.',
      upcoming: true,
    })
  }

  const wantsBox =
    recipient.giftPreferences.includes('Gift boxes') ||
    recipient.giftPreferences.includes('Chocolates & treats') ||
    recipient.giftPreferences.includes('Skincare') ||
    recipient.interests.includes('Food & hosting') ||
    recipient.interests.includes('Wellness & self-care') ||
    categories.length > 0 ||
    !hasOptionalPrefs
  if (wantsBox) {
    categories.push({
      category: 'Gift Boxes',
      to: '/shop/gift-boxes',
      reason: 'Curated multi-item gift boxes work beautifully across relationships and occasions.',
      upcoming: true,
    })
  }

  // Sort deterministically by score descending, then price ascending as gentle tie-breaker
  scored.sort((a, b) => b.score - a.score || a.product.price - b.product.price)

  // If no optional preferences were added, blend popular & trending pieces cleanly
  if (!hasOptionalPrefs) {
    const trendingIds = new Set(trendingPieces().map((p) => p.id))
    const fallbackProducts = scored
      .filter((item) => trendingIds.has(item.product.id) || item.score >= 28)
      .slice(0, limit)
      .map((item) => ({
        ...item,
        reasons: item.reasons.length ? item.reasons : ['Popular KAIROS pick'],
      }))
    return {
      usedFallback: true,
      summary:
        'Showing popular and trending picks tailored to gender, relationship, and occasion. Add interests or gift preferences to sharpen these suggestions.',
      products: fallbackProducts,
      categories,
    }
  }

  return {
    usedFallback: false,
    summary: `Ranked using ${recipient.name}'s saved profile, style, preferences, and ${occasion.toLowerCase()} context.`,
    products: scored.slice(0, limit),
    categories,
  }
}

function addReason(list: string[], text: string) {
  if (!list.includes(text)) list.push(text)
}

export function getPopularFallback(limit = 4): Product[] {
  return trendingPieces().slice(0, limit)
}
