'use client'

// A form with no backend. Sending it checks every field that says what it
// needs (`required`, `type="email"`, `pattern`, `minLength`), marks the ones
// that fail with the field's own invalid style and an inline `<FieldError>`,
// keeps what the visitor typed, and moves focus to the first one. A form that
// passes shows its sentence as a toast — or hands over to `onValid`, which the
// checkout uses to place the order. Server pages keep their markup and hand it
// only the sentence.

import { ErrorMessage } from '@/components/fieldset'
import { toast } from '@/components/toast'
import * as React from 'react'

type Errors = Record<string, string>

const ErrorsContext = React.createContext<Errors>({})

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

const isField = (el: Element): el is Field =>
  el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement

function messageFor(el: Field) {
  const { validity } = el
  if (validity.valueMissing) return 'This field is required'
  if (validity.typeMismatch && el.type === 'email') return 'Enter a valid email address'
  if (validity.tooShort) return `Use at least ${(el as HTMLInputElement).minLength} characters`
  return el.dataset.error || 'Check this field'
}

const mark = (form: HTMLFormElement, name: string, invalid: boolean) => {
  form.querySelectorAll<Field>(`[name="${CSS.escape(name)}"]`).forEach((el) => {
    if (invalid) {
      el.setAttribute('data-invalid', '')
      el.setAttribute('aria-invalid', 'true')
    } else {
      el.removeAttribute('data-invalid')
      el.removeAttribute('aria-invalid')
    }
  })
}

type Props = Omit<React.ComponentPropsWithoutRef<'form'>, 'onSubmit' | 'action' | 'method'> & {
  /** What the visitor reads once the form is sent. */
  success?: string
  /** Empty the fields once the form is sent (a message, a sign-up), rather than keep them (settings). */
  resetOnSuccess?: boolean
  /** Checks a field's attributes cannot say; returns a message per failing field name. */
  validate?: (data: FormData) => Errors
  /** Takes over once every field passes; returns errors to show instead, if any. */
  onValid?: (data: FormData) => Errors | void
}

export function DemoForm({ success, resetOnSuccess = false, validate, onValid, children, ...props }: Props) {
  const [errors, setErrors] = React.useState<Errors>({})

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const found: Errors = {}
    for (const el of Array.from(form.elements)) {
      if (!isField(el) || !el.name || !el.willValidate || el.checkValidity()) continue
      found[el.name] ??= messageFor(el)
    }
    Object.assign(found, validate?.(data))
    if (!Object.keys(found).length) Object.assign(found, onValid?.(data))

    Object.keys(errors).forEach((name) => mark(form, name, false))
    Object.keys(found).forEach((name) => mark(form, name, true))
    setErrors(found)

    if (Object.keys(found).length) {
      const first = Array.from(form.elements).find((el) => isField(el) && el.name in found && el.type !== 'hidden')
      ;(first as Field | undefined)?.focus()
      if (!found._form) toast('Please check the highlighted fields', 'error')
      return
    }
    if (onValid) return
    if (resetOnSuccess) form.reset()
    if (success) toast(success)
  }

  // A field the visitor corrects drops its error as they type.
  const handleInput = (event: React.FormEvent<HTMLFormElement>) => {
    const el = event.target as Field
    if (!el.name || !(el.name in errors)) return
    mark(event.currentTarget, el.name, false)
    setErrors(({ [el.name]: _, ...rest }) => rest)
  }

  return (
    <ErrorsContext.Provider value={errors}>
      <form {...props} noValidate onSubmit={handleSubmit} onInput={handleInput}>
        {children}
      </form>
    </ErrorsContext.Provider>
  )
}

/** The inline message under one field, drawn only while that field fails. */
export function FieldError({ name, className }: { name: string; className?: string }) {
  const message = React.useContext(ErrorsContext)[name]
  return message ? <ErrorMessage className={className}>{message}</ErrorMessage> : null
}

/** A message for the whole form (`_form`), such as an empty bag at checkout. */
export function FormError({ className }: { className?: string }) {
  const message = React.useContext(ErrorsContext)._form
  return message ? (
    <p role="alert" className={className ?? 'mt-4 text-center text-sm/6 text-red-600'}>
      {message}
    </p>
  ) : null
}
