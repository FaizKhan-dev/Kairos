import type { Occasion, Product } from '../collection'

export type GenderOption = 'Female' | 'Male' | 'Non-binary' | 'Prefer not to say'

export type RelationshipOption =
  | 'Friend'
  | 'Partner'
  | 'Spouse'
  | 'Mother'
  | 'Father'
  | 'Sister'
  | 'Brother'
  | 'Child'
  | 'Colleague'
  | 'Mentor'
  | 'Other'

export type InterestOption =
  | 'Fashion & style'
  | 'Coffee & tea'
  | 'Flowers & plants'
  | 'Reading & writing'
  | 'Travel & outdoors'
  | 'Art & design'
  | 'Music & vinyl'
  | 'Food & hosting'
  | 'Wellness & self-care'
  | 'Photography'
  | 'Home & interiors'
  | 'Work & desk setup'

export type GiftPreferenceOption =
  | 'Clothing'
  | 'Accessories'
  | 'Jewellery'
  | 'Bags & leather'
  | 'Flowers'
  | 'Mugs'
  | 'Gift boxes'
  | 'Books'
  | 'Skincare'
  | 'Chocolates & treats'
  | 'Technology'

export type GiftingStyleOption =
  | 'Minimalist'
  | 'Classic'
  | 'Elegant'
  | 'Practical'
  | 'Creative'
  | 'Sentimental'
  | 'Bold & expressive'
  | 'Adventurous'

export type MilestoneDays = 30 | 15 | 10 | 3

export type AdditionalDate = {
  id: string
  label: string
  occasion: Occasion
  /** YYYY-MM-DD (year optional conceptually, stored with a valid year for recurrence) */
  date: string
}

export type RecipientProfile = {
  id: string
  name: string
  /** Full date stored privately as YYYY-MM-DD */
  birthday: string
  gender: GenderOption
  relationship: RelationshipOption
  interests: InterestOption[]
  giftPreferences: GiftPreferenceOption[]
  giftingStyle: GiftingStyleOption[]
  notes: string
  additionalDates: AdditionalDate[]
  createdAt: string
  updatedAt: string
}

export type RecipientInput = Omit<RecipientProfile, 'id' | 'createdAt' | 'updatedAt'>

export type UpcomingEvent = {
  key: string
  recipientId: string
  recipientName: string
  relationship: RelationshipOption
  label: string
  occasion: Occasion
  isBirthday: boolean
  /** Original stored date YYYY-MM-DD (kept private; UI displays month/day only) */
  sourceDate: string
  /** Next calendar occurrence in local time */
  nextDate: Date
  /** Whole days remaining from today (0 = today, 1 = tomorrow) */
  daysLeft: number
  /** Cycle year used to deduplicate reminders */
  cycleYear: number
  /** Calculated turning age on next birthday when birth year is valid */
  turningAge: number | null
}

export type ReminderPreferences = {
  inAppEnabled: boolean
  milestones: Record<MilestoneDays, boolean>
  /** Deduplication keys: `${recipientId}:${eventKey}:${cycleYear}:${milestone}` */
  dismissedKeys: string[]
}

export type ActiveReminder = {
  dedupeKey: string
  milestone: MilestoneDays
  event: UpcomingEvent
  message: string
}

export type GiftRecommendation = {
  product: Product
  score: number
  reasons: string[]
}

export type CategoryRecommendation = {
  category: 'Flowers' | 'Mugs' | 'Gift Boxes'
  to: string
  reason: string
  upcoming: boolean
}

export type RecommendationResult = {
  usedFallback: boolean
  summary: string
  products: GiftRecommendation[]
  categories: CategoryRecommendation[]
}

/**
 * Storage contract designed so browser-local preview storage can be swapped cleanly
 * for Firebase/Firestore, Postgres, or a REST API behind customer authentication.
 */
export interface RecipientRepository {
  readonly mode: 'local-preview' | 'remote-authenticated'
  readonly storageLabel: string
  loadRecipients(): RecipientProfile[]
  saveRecipients(profiles: RecipientProfile[]): boolean
  loadReminderPrefs(): ReminderPreferences
  saveReminderPrefs(prefs: ReminderPreferences): boolean
}

export const GENDER_OPTIONS: GenderOption[] = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
]

export const RELATIONSHIP_OPTIONS: RelationshipOption[] = [
  'Friend',
  'Partner',
  'Spouse',
  'Mother',
  'Father',
  'Sister',
  'Brother',
  'Child',
  'Colleague',
  'Mentor',
  'Other',
]

export const INTEREST_OPTIONS: InterestOption[] = [
  'Fashion & style',
  'Coffee & tea',
  'Flowers & plants',
  'Reading & writing',
  'Travel & outdoors',
  'Art & design',
  'Music & vinyl',
  'Food & hosting',
  'Wellness & self-care',
  'Photography',
  'Home & interiors',
  'Work & desk setup',
]

export const GIFT_PREFERENCE_OPTIONS: GiftPreferenceOption[] = [
  'Clothing',
  'Accessories',
  'Jewellery',
  'Bags & leather',
  'Flowers',
  'Mugs',
  'Gift boxes',
  'Books',
  'Skincare',
  'Chocolates & treats',
  'Technology',
]

export const GIFTING_STYLE_OPTIONS: GiftingStyleOption[] = [
  'Minimalist',
  'Classic',
  'Elegant',
  'Practical',
  'Creative',
  'Sentimental',
  'Bold & expressive',
  'Adventurous',
]

export const REMINDER_MILESTONES: MilestoneDays[] = [30, 15, 10, 3]

export const DEFAULT_REMINDER_PREFS: ReminderPreferences = {
  inAppEnabled: true,
  milestones: {
    30: true,
    15: true,
    10: true,
    3: true,
  },
  dismissedKeys: [],
}
