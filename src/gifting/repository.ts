import {
  DEFAULT_REMINDER_PREFS,
  type RecipientProfile,
  type RecipientRepository,
  type ReminderPreferences,
} from './types'

const RECIPIENTS_KEY = 'kairos.gifting.recipients.v2'
const LEGACY_KEY = 'kairos.journey.v1'
const REMINDERS_KEY = 'kairos.gifting.reminders.v2'

/**
 * Local browser preview repository.
 *
 * INTEGRATION POINT:
 * Replace this adapter with an authenticated remote repository (e.g., Firestore under
 * `users/{uid}/recipients`, PostgreSQL via REST API, or Supabase) once customer accounts
 * and a backend database are provisioned. UI components depend only on RecipientRepository.
 */
export const recipientRepository: RecipientRepository = {
  mode: 'local-preview',
  storageLabel: 'Stored locally in this browser (no cloud account connected yet)',

  loadRecipients(): RecipientProfile[] {
    try {
      const raw = localStorage.getItem(RECIPIENTS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) return parsed.filter(isValidRecipient)
      }
      // Migrate any legacy Phase 1 preview records once without losing saved dates
      const legacyRaw = localStorage.getItem(LEGACY_KEY)
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw)
        if (Array.isArray(legacy) && legacy.length) {
          const migrated: RecipientProfile[] = legacy
            .filter((item) => typeof item?.name === 'string' && typeof item?.date === 'string')
            .map((item) => ({
              id: String(item.id || Date.now().toString(36)),
              name: item.name,
              birthday: item.date,
              gender: 'Prefer not to say',
              relationship: 'Friend',
              interests: [],
              giftPreferences: [],
              giftingStyle: [],
              notes: typeof item.note === 'string' ? item.note : '',
              additionalDates: [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }))
          if (migrated.length) {
            localStorage.setItem(RECIPIENTS_KEY, JSON.stringify(migrated))
            return migrated
          }
        }
      }
      return []
    } catch {
      return []
    }
  },

  saveRecipients(profiles: RecipientProfile[]): boolean {
    try {
      localStorage.setItem(RECIPIENTS_KEY, JSON.stringify(profiles))
      return true
    } catch {
      return false
    }
  },

  loadReminderPrefs(): ReminderPreferences {
    try {
      const raw = localStorage.getItem(REMINDERS_KEY)
      if (!raw) return DEFAULT_REMINDER_PREFS
      const parsed = JSON.parse(raw)
      return {
        inAppEnabled: typeof parsed?.inAppEnabled === 'boolean' ? parsed.inAppEnabled : true,
        milestones: {
          30: parsed?.milestones?.[30] ?? true,
          15: parsed?.milestones?.[15] ?? true,
          10: parsed?.milestones?.[10] ?? true,
          3: parsed?.milestones?.[3] ?? true,
        },
        dismissedKeys: Array.isArray(parsed?.dismissedKeys)
          ? parsed.dismissedKeys.filter((k: unknown): k is string => typeof k === 'string')
          : [],
      }
    } catch {
      return DEFAULT_REMINDER_PREFS
    }
  },

  saveReminderPrefs(prefs: ReminderPreferences): boolean {
    try {
      localStorage.setItem(REMINDERS_KEY, JSON.stringify(prefs))
      return true
    } catch {
      return false
    }
  },
}

function isValidRecipient(item: unknown): item is RecipientProfile {
  if (!item || typeof item !== 'object') return false
  const r = item as Record<string, unknown>
  return (
    typeof r.id === 'string' &&
    typeof r.name === 'string' &&
    typeof r.birthday === 'string' &&
    typeof r.gender === 'string' &&
    typeof r.relationship === 'string' &&
    Array.isArray(r.interests) &&
    Array.isArray(r.giftPreferences) &&
    Array.isArray(r.giftingStyle)
  )
}
