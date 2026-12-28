import type { ActiveReminder, MilestoneDays, RecipientProfile, ReminderPreferences, UpcomingEvent } from './types'
import { REMINDER_MILESTONES } from './types'

const MS_PER_DAY = 86_400_000

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

/**
 * Parses YYYY-MM-DD strictly and rejects invalid calendar dates (e.g., Feb 30).
 */
export function parseIsoDate(value: string): { year: number; month: number; day: number } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [year, month, day] = value.split('-').map(Number)
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const check = new Date(year, month - 1, day)
  if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) {
    return null
  }
  return { year, month, day }
}

export function validateBirthday(value: string, now = new Date()): string | null {
  if (!value) return 'Please select a birthday (day, month, and year).'
  const parsed = parseIsoDate(value)
  if (!parsed) return 'Please enter a valid calendar date.'
  const candidate = new Date(parsed.year, parsed.month - 1, parsed.day)
  if (candidate > startOfDay(now)) return 'Birthday cannot be in the future.'
  if (parsed.year < 1900) return 'Please enter a birth year from 1900 onward.'
  return null
}

/**
 * Resolves a month/day in a given calendar year, mapping Feb 29 to Feb 28 in non-leap years.
 */
function dateInYear(year: number, month: number, day: number): Date {
  if (month === 2 && day === 29 && !isLeapYear(year)) {
    return new Date(year, 1, 28)
  }
  return new Date(year, month - 1, day)
}

/**
 * Returns the next upcoming annual occurrence on or after today, handling year rollover & leap years.
 */
export function getNextAnnualOccurrence(dateStr: string, now = new Date()): {
  nextDate: Date
  cycleYear: number
  daysLeft: number
} | null {
  const parsed = parseIsoDate(dateStr)
  if (!parsed) return null
  const today = startOfDay(now)
  let cycleYear = today.getFullYear()
  let nextDate = dateInYear(cycleYear, parsed.month, parsed.day)
  if (nextDate < today) {
    cycleYear += 1
    nextDate = dateInYear(cycleYear, parsed.month, parsed.day)
  }
  const daysLeft = Math.round((nextDate.getTime() - today.getTime()) / MS_PER_DAY)
  return { nextDate, cycleYear, daysLeft }
}

/**
 * Calculates the recipient's age they will turn on the upcoming birthday occurrence.
 */
export function getTurningAge(birthdayStr: string, cycleYear: number): number | null {
  const parsed = parseIsoDate(birthdayStr)
  if (!parsed) return null
  const age = cycleYear - parsed.year
  return age >= 0 && age <= 130 ? age : null
}

/**
 * Calculates the recipient's current completed age as of today.
 */
export function getCurrentAge(birthdayStr: string, now = new Date()): number | null {
  const parsed = parseIsoDate(birthdayStr)
  if (!parsed) return null
  const today = startOfDay(now)
  let age = today.getFullYear() - parsed.year
  const thisYearBirthday = dateInYear(today.getFullYear(), parsed.month, parsed.day)
  if (today < thisYearBirthday) age -= 1
  return age >= 0 && age <= 130 ? age : null
}

export function getAgeGroup(age: number | null): 'young-adult' | 'adult' | 'mature' | 'unknown' {
  if (age === null) return 'unknown'
  if (age < 26) return 'young-adult'
  if (age < 46) return 'adult'
  return 'mature'
}

/**
 * Privacy-safe display (month and day only, without exposing full birth year in lists).
 */
export function formatMonthDay(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function formatIsoMonthDay(dateStr: string): string {
  const parsed = parseIsoDate(dateStr)
  if (!parsed) return dateStr
  return formatMonthDay(new Date(parsed.year, parsed.month - 1, parsed.day))
}

export function formatCountdown(daysLeft: number): string {
  if (daysLeft === 0) return 'Today'
  if (daysLeft === 1) return '1 day left'
  return `${daysLeft} days left`
}

/**
 * Builds a chronologically sorted list of all upcoming birthdays & extra dates across recipients.
 */
export function getUpcomingEvents(recipients: RecipientProfile[], now = new Date()): UpcomingEvent[] {
  const events: UpcomingEvent[] = []
  for (const r of recipients) {
    const bday = getNextAnnualOccurrence(r.birthday, now)
    if (bday) {
      events.push({
        key: 'birthday',
        recipientId: r.id,
        recipientName: r.name,
        relationship: r.relationship,
        label: 'Birthday',
        occasion: 'Birthdays',
        isBirthday: true,
        sourceDate: r.birthday,
        nextDate: bday.nextDate,
        daysLeft: bday.daysLeft,
        cycleYear: bday.cycleYear,
        turningAge: getTurningAge(r.birthday, bday.cycleYear),
      })
    }
    for (const extra of r.additionalDates || []) {
      const next = getNextAnnualOccurrence(extra.date, now)
      if (!next) continue
      events.push({
        key: `date-${extra.id}`,
        recipientId: r.id,
        recipientName: r.name,
        relationship: r.relationship,
        label: extra.label || extra.occasion,
        occasion: extra.occasion,
        isBirthday: false,
        sourceDate: extra.date,
        nextDate: next.nextDate,
        daysLeft: next.daysLeft,
        cycleYear: next.cycleYear,
        turningAge: null,
      })
    }
  }
  return events.sort((a, b) => a.daysLeft - b.daysLeft || a.recipientName.localeCompare(b.recipientName))
}

/**
 * Computes deduplicated active in-app reminders for the nearest triggered milestone
 * (30, 15, 10, or 3 days before) per recipient, event, and calendar cycle year.
 */
export function getActiveReminders(
  events: UpcomingEvent[],
  prefs: ReminderPreferences,
): ActiveReminder[] {
  if (!prefs.inAppEnabled) return []
  const dismissed = new Set(prefs.dismissedKeys)
  const enabledMilestones = REMINDER_MILESTONES.filter((m) => prefs.milestones[m]).sort((a, b) => a - b)
  if (!enabledMilestones.length) return []

  const reminders: ActiveReminder[] = []
  for (const event of events) {
    // Pick the single nearest enabled milestone window that the event currently falls inside.
    // This prevents stacked duplicate alerts for the same birthday cycle.
    const milestone = enabledMilestones.find((m) => event.daysLeft <= m)
    if (milestone === undefined) continue

    const dedupeKey = `${event.recipientId}:${event.key}:${event.cycleYear}:${milestone}`
    if (dismissed.has(dedupeKey)) continue

    const who = event.relationship === 'Other' ? event.recipientName : `${event.recipientName} (${event.relationship})`
    const timing =
      event.daysLeft === 0
        ? 'is today'
        : event.daysLeft === 1
          ? 'is tomorrow'
          : `is in ${event.daysLeft} days`

    const prompt =
      event.daysLeft <= 3
        ? 'Check eligible Karachi quick-delivery options right away.'
        : event.daysLeft <= 10
          ? 'Good time to finalise your gift and add a personal note.'
          : 'Start planning something special.'

    reminders.push({
      dedupeKey,
      milestone,
      event,
      message: `${who}'s ${event.label.toLowerCase()} ${timing}. ${prompt}`,
    })
  }
  return reminders
}
