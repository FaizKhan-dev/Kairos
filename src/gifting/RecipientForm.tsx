import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { Icon } from '../ui'
import { useDrawerMotion } from '../motion'
import { validateBirthday } from './dates'
import {
  GENDER_OPTIONS,
  GIFT_PREFERENCE_OPTIONS,
  GIFTING_STYLE_OPTIONS,
  INTEREST_OPTIONS,
  RELATIONSHIP_OPTIONS,
  type GenderOption,
  type GiftPreferenceOption,
  type GiftingStyleOption,
  type InterestOption,
  type RecipientInput,
  type RecipientProfile,
  type RelationshipOption,
} from './types'

type Props = {
  initial?: RecipientProfile
  onSave: (data: RecipientInput) => void
  onClose: () => void
}

function toggleItem<T extends string>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((i) => i !== value) : [...list, value]
}

export function RecipientForm({ initial, onSave, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [step, setStep] = useState<1 | 2>(1)

  // Step 1: Required fields
  const [name, setName] = useState(initial?.name || '')
  const [birthday, setBirthday] = useState(initial?.birthday || '')
  const [gender, setGender] = useState<GenderOption | ''>(initial?.gender || '')
  const [relationship, setRelationship] = useState<RelationshipOption | ''>(
    initial?.relationship || '',
  )

  // Step 2: Optional preferences (clearly skippable)
  const [interests, setInterests] = useState<InterestOption[]>(initial?.interests || [])
  const [giftPreferences, setGiftPreferences] = useState<GiftPreferenceOption[]>(
    initial?.giftPreferences || [],
  )
  const [giftingStyle, setGiftingStyle] = useState<GiftingStyleOption[]>(
    initial?.giftingStyle || [],
  )
  const [notes, setNotes] = useState(initial?.notes || '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLInputElement>('input')?.focus()
    return () => dialog.close()
  }, [])
  useDrawerMotion(ref, 'right')

  function validateStep1(): boolean {
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Please enter a name.'
    else if (name.trim().length > 60) next.name = 'Keep the name under 60 characters.'
    const bdayErr = validateBirthday(birthday)
    if (bdayErr) next.birthday = bdayErr
    if (!gender) next.gender = 'Please choose an option.'
    if (!relationship) next.relationship = 'Please select their relationship to you.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleNext() {
    if (validateStep1()) setStep(2)
  }

  function submit(skipOptional = false) {
    if (!validateStep1()) {
      setStep(1)
      return
    }
    onSave({
      name: name.trim(),
      birthday,
      gender: gender as GenderOption,
      relationship: relationship as RelationshipOption,
      interests: skipOptional ? [] : interests,
      giftPreferences: skipOptional ? [] : giftPreferences,
      giftingStyle: skipOptional ? [] : giftingStyle,
      notes: skipOptional ? '' : notes.trim().slice(0, 300),
      additionalDates: initial?.additionalDates || [],
    })
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault()
    if (step === 1) handleNext()
    else submit(false)
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="recipient-form-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="drawer gj-drawer">
        <div className="row drawer-title">
          <div>
            <p className="gj-kicker">
              Step {step} of 2 · {step === 1 ? 'Required details' : 'Optional preferences'}
            </p>
            <h2 id="recipient-form-title">
              {initial ? `Edit ${initial.name}` : 'Add Someone Special'}
            </h2>
          </div>
          <button type="button" aria-label="Close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="gj-form" noValidate>
          {step === 1 ? (
            <>
              <label className="field">
                <span>
                  Name <em className="req">Required</em>
                </span>
                <input
                  type="text"
                  maxLength={60}
                  placeholder="e.g. Sara, Bilal, Ammi"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors({ ...errors, name: '' })
                  }}
                />
                {errors.name && (
                  <small className="field-error" role="alert">
                    {errors.name}
                  </small>
                )}
              </label>

              <label className="field">
                <span>
                  Birthday <em className="req">Required</em>
                </span>
                <input
                  type="date"
                  value={birthday}
                  onChange={(e) => {
                    setBirthday(e.target.value)
                    if (errors.birthday) setErrors({ ...errors, birthday: '' })
                  }}
                />
                <small className="muted">
                  Used privately to calculate the next birthday, age group, and countdown. We only
                  show month and day in overview lists.
                </small>
                {errors.birthday && (
                  <small className="field-error" role="alert">
                    {errors.birthday}
                  </small>
                )}
              </label>

              <label className="field">
                <span>
                  Gender <em className="req">Required</em>
                </span>
                <select
                  value={gender}
                  onChange={(e) => {
                    setGender(e.target.value as GenderOption)
                    if (errors.gender) setErrors({ ...errors, gender: '' })
                  }}
                >
                  <option value="">Select gender</option>
                  {GENDER_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                {errors.gender && (
                  <small className="field-error" role="alert">
                    {errors.gender}
                  </small>
                )}
              </label>

              <label className="field">
                <span>
                  Relationship <em className="req">Required</em>
                </span>
                <select
                  value={relationship}
                  onChange={(e) => {
                    setRelationship(e.target.value as RelationshipOption)
                    if (errors.relationship) setErrors({ ...errors, relationship: '' })
                  }}
                >
                  <option value="">Select relationship</option>
                  {RELATIONSHIP_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {errors.relationship && (
                  <small className="field-error" role="alert">
                    {errors.relationship}
                  </small>
                )}
              </label>

              <div className="gj-privacy-note">
                <p>
                  <strong>Privacy note:</strong> This information is used only to calculate upcoming
                  reminders and suggest relevant gifts for you. We never ask for a recipient&rsquo;s
                  email address and never contact them directly.
                </p>
              </div>

              <div className="gj-form-actions">
                <button type="submit" className="solid row">
                  Continue to preferences <Icon name="right" />
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="muted gj-step-intro">
                Everything on this step is optional. Add a few details to sharpen gift suggestions,
                or skip straight to saving.
              </p>

              <fieldset className="gj-fieldset">
                <legend>
                  Interests &amp; hobbies <em className="opt">Optional</em>
                </legend>
                <div className="gj-chips">
                  {INTEREST_OPTIONS.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className="gj-chip"
                      aria-pressed={interests.includes(item)}
                      onClick={() => setInterests(toggleItem(interests, item))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="gj-fieldset">
                <legend>
                  Gift preferences <em className="opt">Optional</em>
                </legend>
                <div className="gj-chips">
                  {GIFT_PREFERENCE_OPTIONS.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className="gj-chip"
                      aria-pressed={giftPreferences.includes(item)}
                      onClick={() => setGiftPreferences(toggleItem(giftPreferences, item))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="gj-fieldset">
                <legend>
                  Personality or gifting style <em className="opt">Optional</em>
                </legend>
                <div className="gj-chips">
                  {GIFTING_STYLE_OPTIONS.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className="gj-chip"
                      aria-pressed={giftingStyle.includes(item)}
                      onClick={() => setGiftingStyle(toggleItem(giftingStyle, item))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="field">
                <span>
                  Additional notes <em className="opt">Optional</em>
                </span>
                <textarea
                  rows={3}
                  maxLength={300}
                  placeholder="Favourite colors, sizing hints, or gift ideas to remember..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>

              <div className="gj-form-actions">
                <button type="submit" className="solid row">
                  {initial ? 'Save changes' : 'Save recipient'} <Icon name="plus" />
                </button>
                <div className="row gj-secondary-actions">
                  <button type="button" className="underline" onClick={() => setStep(1)}>
                    Back
                  </button>
                  {!initial && (
                    <button type="button" className="underline" onClick={() => submit(true)}>
                      Skip &amp; save now
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </form>
      </div>
    </dialog>
  )
}
