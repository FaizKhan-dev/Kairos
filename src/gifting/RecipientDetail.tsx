import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { money, occasions, type Occasion } from '../collection'
import { Flat, Icon, Photo } from '../ui'
import type { Store } from '../main'
import {
  formatCountdown,
  formatIsoMonthDay,
  formatMonthDay,
  getActiveReminders,
  getCurrentAge,
  getNextAnnualOccurrence,
  getUpcomingEvents,
  parseIsoDate,
} from './dates'
import { getRecommendationsForRecipient } from './recommendations'
import { RecipientForm } from './RecipientForm'

export function RecipientDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    recipients,
    reminderPrefs,
    updateRecipient,
    deleteRecipient,
    addImportantDate,
    removeImportantDate,
    dismissReminder,
  } = useOutletContext<Store>()

  const recipient = recipients.find((r) => r.id === id)
  const [editing, setEditing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [addingDate, setAddingDate] = useState(false)
  const [newLabel, setNewLabel] = useState('')
  const [newOccasion, setNewOccasion] = useState<Occasion>('Anniversaries')
  const [newDate, setNewDate] = useState('')
  const [dateError, setDateError] = useState('')
  const [activeOccasion, setActiveOccasion] = useState<Occasion>('Birthdays')

  if (!recipient) {
    return (
      <section className="empty">
        <h1>Recipient not found</h1>
        <p className="muted">This profile may have been removed from your local Gifting Journey.</p>
        <Link to="/gifting-journey" className="arrow">
          Back to My Gifting Journey <Icon name="left" />
        </Link>
      </section>
    )
  }

  const nextBday = getNextAnnualOccurrence(recipient.birthday)
  const age = getCurrentAge(recipient.birthday)
  const turningAge = nextBday && age !== null ? age + (nextBday.daysLeft === 0 ? 0 : 1) : null
  const events = getUpcomingEvents([recipient])
  const activeReminders = getActiveReminders(events, reminderPrefs)
  const recommendations = getRecommendationsForRecipient(recipient, activeOccasion, 8)

  function handleAddDate(e: FormEvent) {
    e.preventDefault()
    if (!newLabel.trim()) {
      setDateError('Add a short title for this date.')
      return
    }
    if (!parseIsoDate(newDate)) {
      setDateError('Choose a valid date.')
      return
    }
    setDateError('')
    addImportantDate(recipient!.id, {
      id: Date.now().toString(36),
      label: newLabel.trim(),
      occasion: newOccasion,
      date: newDate,
    })
    setNewLabel('')
    setNewDate('')
    setAddingDate(false)
  }

  function handleDelete() {
    deleteRecipient(recipient!.id)
    navigate('/gifting-journey')
  }

  const hasDetails =
    recipient.interests.length > 0 ||
    recipient.giftPreferences.length > 0 ||
    recipient.giftingStyle.length > 0 ||
    recipient.notes.trim().length > 0

  return (
    <section className="shop gj-detail-page">
      <Link to="/gifting-journey" className="arrow breadcrumb">
        <Icon name="left" /> My Gifting Journey
      </Link>

      <div className="gj-detail-head">
        <div>
          <p className="gj-kicker">
            {recipient.relationship} · {recipient.gender}
            {age !== null ? ` · Age ${age}` : ''}
          </p>
          <h1>{recipient.name}</h1>
          {nextBday && (
            <p className="gj-detail-countdown">
              Next birthday: <strong>{formatMonthDay(nextBday.nextDate)}</strong> ·{' '}
              <span className="countdown">{formatCountdown(nextBday.daysLeft)}</span>
              {turningAge !== null && (
                <span className="muted"> · Turning {turningAge}</span>
              )}
            </p>
          )}
        </div>
        <div className="gj-detail-actions">
          <button type="button" className="cover-cta primary" onClick={() => setEditing(true)}>
            Edit profile
          </button>
          {confirmDelete ? (
            <div className="gj-inline-confirm">
              <button type="button" className="underline gj-danger" onClick={handleDelete}>
                Confirm delete
              </button>
              <button type="button" className="underline" onClick={() => setConfirmDelete(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" className="underline" onClick={() => setConfirmDelete(true)}>
              Delete
            </button>
          )}
        </div>
      </div>

      {activeReminders.length > 0 && (
        <div className="gj-reminders-stack">
          {activeReminders.map((rem) => (
            <div key={rem.dedupeKey} className="gj-reminder-banner row">
              <p>
                <strong>{rem.milestone}-day reminder:</strong> {rem.message}
              </p>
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

      <div className="gj-profile-grid">
        <div className="gj-profile-block">
          <h2>Saved preferences</h2>
          {hasDetails ? (
            <dl className="gj-prefs-dl">
              {recipient.interests.length > 0 && (
                <>
                  <dt>Interests</dt>
                  <dd>{recipient.interests.join(' · ')}</dd>
                </>
              )}
              {recipient.giftPreferences.length > 0 && (
                <>
                  <dt>Gift preferences</dt>
                  <dd>{recipient.giftPreferences.join(' · ')}</dd>
                </>
              )}
              {recipient.giftingStyle.length > 0 && (
                <>
                  <dt>Gifting style</dt>
                  <dd>{recipient.giftingStyle.join(' · ')}</dd>
                </>
              )}
              {recipient.notes.trim() && (
                <>
                  <dt>Notes</dt>
                  <dd>{recipient.notes}</dd>
                </>
              )}
            </dl>
          ) : (
            <p className="muted">
              No optional interests or preferences added yet.{' '}
              <button type="button" className="underline" onClick={() => setEditing(true)}>
                Add preferences
              </button>{' '}
              to sharpen gift recommendations.
            </p>
          )}
        </div>

        <div className="gj-profile-block">
          <div className="row">
            <h2>Important dates</h2>
            <button
              type="button"
              className="underline"
              onClick={() => setAddingDate((v) => !v)}
            >
              {addingDate ? 'Cancel' : 'Add another date'}
            </button>
          </div>
          <div className="gj-dates-list">
            {events.map((ev) => (
              <div key={ev.key} className="gj-date-row row">
                <div>
                  <strong>{ev.label}</strong>
                  <p className="muted">
                    {ev.occasion} · {formatMonthDay(ev.nextDate)}
                  </p>
                </div>
                <div className="gj-date-end">
                  <span className="countdown">{formatCountdown(ev.daysLeft)}</span>
                  {!ev.isBirthday && (
                    <button
                      type="button"
                      className="underline"
                      onClick={() =>
                        removeImportantDate(recipient.id, ev.key.replace(/^date-/, ''))
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {addingDate && (
            <form onSubmit={handleAddDate} className="gj-add-date-form" noValidate>
              <label className="field">
                <span>Date label</span>
                <input
                  type="text"
                  maxLength={50}
                  placeholder="e.g. Anniversary, Graduation"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                />
              </label>
              <label className="field">
                <span>Occasion</span>
                <select
                  value={newOccasion}
                  onChange={(e) => setNewOccasion(e.target.value as Occasion)}
                >
                  {occasions.map((o) => (
                    <option key={o.slug} value={o.name}>
                      {o.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Date</span>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                />
              </label>
              {dateError && (
                <small className="field-error" role="alert">
                  {dateError}
                </small>
              )}
              <button type="submit" className="solid row">
                Save date <Icon name="plus" />
              </button>
            </form>
          )}
          <p className="gj-private-caption muted">
            Saved birthday: {formatIsoMonthDay(recipient.birthday)} (birth year kept private from
            overview lists).
          </p>
        </div>
      </div>

      <div className="gj-recs-section">
        <div className="section-heading row gj-recs-heading">
          <div>
            <h2>Gift ideas for {recipient.name}</h2>
            <p className="muted gj-recs-summary">{recommendations.summary}</p>
          </div>
          <label className="gj-occasion-select">
            <span className="muted">Occasion:</span>
            <select
              aria-label="Filter recommendations by occasion"
              value={activeOccasion}
              onChange={(e) => setActiveOccasion(e.target.value as Occasion)}
            >
              {occasions.map((o) => (
                <option key={o.slug} value={o.name}>
                  {o.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid">
          {recommendations.products.map(({ product: p, reasons }) => (
            <Link key={p.id} to={'/product/' + p.id} className="card">
              <div className="swapper" aria-hidden="true">
                <Flat p={p} lazy />
                <Photo frame={p.frame} sizes="(max-width: 740px) 48vw, 25vw" />
              </div>
              <div className="card-caption">
                <span>{p.name}</span>
                <span>{money(p.price)}</span>
                <span className="muted">
                  {p.category} · {p.color}
                </span>
              </div>
              {reasons.length > 0 && (
                <p className="gj-match-reason">{reasons.join(' · ')}</p>
              )}
            </Link>
          ))}
        </div>

        {recommendations.categories.length > 0 && (
          <div className="gj-cat-suggestions">
            <h3>Category suggestions (vendor lineups coming soon)</h3>
            <p className="muted">
              No fabricated items or prices are shown for categories still being sourced. Explore
              these upcoming gifting collections:
            </p>
            <div className="gj-cat-grid">
              {recommendations.categories.map((cat) => (
                <Link key={cat.category} to={cat.to} className="occasion-card">
                  <div className="row">
                    <strong>{cat.category}</strong>
                    <Icon name="upRight" />
                  </div>
                  <p>{cat.reason}</p>
                  <span className="muted">Vendor selection in progress</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="journey-callout">
          <p>Want to browse beyond these tailored matches?</p>
          <Link to="/shop" className="cover-cta primary">
            Explore All Gift Ideas <Icon name="upRight" />
          </Link>
        </div>
      </div>

      {editing && (
        <RecipientForm
          initial={recipient}
          onSave={(data) => {
            updateRecipient(recipient.id, data)
            setEditing(false)
          }}
          onClose={() => setEditing(false)}
        />
      )}
    </section>
  )
}
