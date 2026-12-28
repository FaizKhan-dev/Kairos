import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { Icon, Photo } from '../ui'
import type { Store } from '../main'
import {
  formatCountdown,
  formatIsoMonthDay,
  formatMonthDay,
  getActiveReminders,
  getNextAnnualOccurrence,
  getUpcomingEvents,
} from './dates'
import { REMINDER_MILESTONES, type RecipientProfile } from './types'
import { RecipientForm } from './RecipientForm'

export function GiftingJourneyPage() {
  const {
    recipients,
    reminderPrefs,
    storageError,
    addRecipient,
    updateRecipient,
    deleteRecipient,
    dismissReminder,
    updateReminderPrefs,
  } = useOutletContext<Store>()

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<RecipientProfile | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [prefsOpen, setPrefsOpen] = useState(false)

  const upcomingEvents = getUpcomingEvents(recipients)
  const activeReminders = getActiveReminders(upcomingEvents, reminderPrefs)

  return (
    <section className="shop gj-page">
      {/* A. Introduction */}
      <div className="gj-hero">
        <div className="gj-hero-copy">
          <p className="gj-kicker">My Gifting Journey</p>
          <h1>Never Miss a Moment That Matters.</h1>
          <p className="gj-lead">
            Keep track of the important people in your life. Save their special dates, discover
            thoughtful gift ideas and let KAIROS help you prepare for every occasion.
          </p>
          <div className="gj-hero-actions">
            <button
              type="button"
              className="cover-cta primary"
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              Add Someone Special <Icon name="plus" />
            </button>
            <Link to="/shop" className="cover-cta secondary underline">
              Explore All Gifts
            </Link>
          </div>
          <p className="gj-storage-notice">
            Account &amp; storage status: Firebase setup was skipped, so profiles and reminders are
            currently stored <strong>locally in this browser</strong> rather than synced to a
            customer account. Connect authentication and a database later to keep data private
            across devices.
          </p>
          {storageError && (
            <p className="field-error" role="alert">
              Browser storage is unavailable or blocked. Changes may clear when you close this tab.
            </p>
          )}
        </div>
        <div className="gj-hero-media">
          <Photo frame="exchange" sizes="(max-width: 900px) 100vw, 48vw" eager />
        </div>
      </div>

      {/* In-App Birthday & Occasion Reminders */}
      <section className="gj-section" aria-label="Reminders">
        <div className="section-heading row gj-section-head">
          <h2>Reminders</h2>
          <button
            type="button"
            className="underline"
            aria-expanded={prefsOpen}
            onClick={() => setPrefsOpen((v) => !v)}
          >
            {prefsOpen ? 'Hide preferences' : 'Reminder preferences'}
          </button>
        </div>

        {prefsOpen && (
          <div className="gj-prefs-panel">
            <label className="gj-toggle-row">
              <input
                type="checkbox"
                checked={reminderPrefs.inAppEnabled}
                onChange={(e) =>
                  updateReminderPrefs({ ...reminderPrefs, inAppEnabled: e.target.checked })
                }
              />
              <span>Show in-app reminders inside My Gifting Journey</span>
            </label>
            <div className="gj-milestones">
              {REMINDER_MILESTONES.map((days) => (
                <label key={days} className="gj-check-chip">
                  <input
                    type="checkbox"
                    disabled={!reminderPrefs.inAppEnabled}
                    checked={reminderPrefs.milestones[days]}
                    onChange={(e) =>
                      updateReminderPrefs({
                        ...reminderPrefs,
                        milestones: { ...reminderPrefs.milestones, [days]: e.target.checked },
                      })
                    }
                  />
                  <span>{days} days before</span>
                </label>
              ))}
            </div>
            <p className="muted gj-backend-note">
              In-app reminders work locally when you visit KAIROS. Automated email or push
              notifications are not sent yet — those require connecting a backend scheduler (such as
              a daily cron job or cloud function) and a verified email/notification provider.
            </p>
          </div>
        )}

        {activeReminders.length === 0 ? (
          <p className="muted gj-quiet-line">
            {recipients.length === 0
              ? 'Reminders will appear here when saved dates come within 30, 15, 10, or 3 days.'
              : 'No active reminders right now. Milestones trigger automatically at 30, 15, 10, and 3 days before each occasion.'}
          </p>
        ) : (
          <div className="gj-reminders-stack">
            {activeReminders.map((rem) => (
              <div key={rem.dedupeKey} className="gj-reminder-banner row">
                <div>
                  <p>
                    <strong>{rem.milestone}-day reminder</strong> · {rem.message}
                  </p>
                  <Link className="arrow" to={`/gifting-journey/${rem.event.recipientId}`}>
                    Explore gift suggestions <Icon name="upRight" />
                  </Link>
                </div>
                <button
                  type="button"
                  className="underline"
                  onClick={() => dismissReminder(rem.dedupeKey)}
                >
                  Mark seen
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* B. Upcoming Occasions */}
      <section className="gj-section" aria-label="Upcoming occasions">
        <div className="section-heading row gj-section-head">
          <h2>Upcoming occasions</h2>
          <span className="muted">{upcomingEvents.length} tracked</span>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="gj-empty-card">
            <p className="gj-empty-title">
              Your gifting journey starts here. Add someone special and we&rsquo;ll help you
              remember their important moments.
            </p>
            <button
              type="button"
              className="cover-cta primary"
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              Add Your First Recipient <Icon name="plus" />
            </button>
          </div>
        ) : (
          <div className="gj-upcoming-grid">
            {upcomingEvents.map((ev) => {
              const target = recipients.find((r) => r.id === ev.recipientId)
              return (
                <article key={`${ev.recipientId}-${ev.key}`} className="gj-event-card">
                  <div className="row">
                    <span className="muted">
                      {ev.relationship} · {ev.label}
                    </span>
                    <strong className="countdown">{formatCountdown(ev.daysLeft)}</strong>
                  </div>
                  <h3>{ev.recipientName}</h3>
                  <p className="muted">{formatMonthDay(ev.nextDate)}</p>
                  <div className="gj-card-actions row">
                    <Link className="arrow" to={`/gifting-journey/${ev.recipientId}`}>
                      Explore gift suggestions <Icon name="upRight" />
                    </Link>
                    {target && (
                      <button
                        type="button"
                        className="underline"
                        onClick={() => {
                          setEditing(target)
                          setFormOpen(true)
                        }}
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* C. Saved People */}
      <section className="gj-section" aria-label="Saved people">
        <div className="section-heading row gj-section-head">
          <h2>Saved people</h2>
          {recipients.length > 0 && (
            <button
              type="button"
              className="arrow"
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              Add someone <Icon name="plus" />
            </button>
          )}
        </div>

        {recipients.length === 0 ? (
          <p className="muted gj-quiet-line">
            You can save as many family members, friends, or colleagues as you like.
          </p>
        ) : (
          <div className="gj-people-list">
            {recipients.map((r) => {
              const nextBday = getNextAnnualOccurrence(r.birthday)
              const tags = [...r.interests, ...r.giftPreferences, ...r.giftingStyle].slice(0, 4)
              return (
                <article key={r.id} className="gj-person-row">
                  <div className="gj-person-main">
                    <div>
                      <Link to={`/gifting-journey/${r.id}`} className="gj-person-name">
                        {r.name}
                      </Link>
                      <p className="muted">
                        {r.relationship} · Birthday {formatIsoMonthDay(r.birthday)}
                        {nextBday ? ` · ${formatCountdown(nextBday.daysLeft)}` : ''}
                        {r.additionalDates?.length
                          ? ` · +${r.additionalDates.length} extra date${r.additionalDates.length === 1 ? '' : 's'}`
                          : ''}
                      </p>
                      {tags.length > 0 && <p className="gj-person-tags">{tags.join(' · ')}</p>}
                    </div>
                  </div>
                  <div className="gj-person-actions">
                    <Link to={`/gifting-journey/${r.id}`} className="arrow">
                      View gifts <Icon name="upRight" />
                    </Link>
                    <button
                      type="button"
                      className="underline"
                      onClick={() => {
                        setEditing(r)
                        setFormOpen(true)
                      }}
                    >
                      Edit
                    </button>
                    {deletingId === r.id ? (
                      <span className="gj-inline-confirm">
                        <button
                          type="button"
                          className="underline gj-danger"
                          onClick={() => {
                            deleteRecipient(r.id)
                            setDeletingId(null)
                          }}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          className="underline"
                          onClick={() => setDeletingId(null)}
                        >
                          Cancel
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="underline"
                        onClick={() => setDeletingId(r.id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {formOpen && (
        <RecipientForm
          initial={editing || undefined}
          onSave={(data) => {
            if (editing) updateRecipient(editing.id, data)
            else addRecipient(data)
            setFormOpen(false)
            setEditing(null)
          }}
          onClose={() => {
            setFormOpen(false)
            setEditing(null)
          }}
        />
      )}
    </section>
  )
}
