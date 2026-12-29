'use client'

import { ArrowUpRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  contactFieldLabels,
  readContactValues,
  requiredContactFields,
  validateContact,
  type ContactField,
  type ContactState,
} from '../lib/contact'
import { contactDetails } from '../lib/content'
import { cn } from '../lib/utils'

const initialState: ContactState = { status: 'idle' }

const requestTimeoutMs = 20000

// Next.js builds post to /api/contact; the XAMPP static build posts to contact.php.
const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '/api/contact'

const formFields: ContactField[] = ['businessName', 'email', 'phone', 'website', 'location']

const inputTypes: Record<ContactField, string> = {
  businessName: 'text',
  email: 'email',
  phone: 'tel',
  website: 'text',
  location: 'text',
}

const autoCompleteValues: Record<ContactField, string> = {
  businessName: 'organization',
  email: 'email',
  phone: 'tel',
  website: 'url',
  location: 'address-level2',
}

const placeholders: Record<ContactField, string> = {
  businessName: 'Your business name',
  email: 'you@company.com',
  phone: '+1 555 000 0000',
  website: 'yourbusiness.com',
  location: 'City, Country',
}

export function ContactForm() {
  const [state, setState] = useState<ContactState>(initialState)
  const [isPending, setIsPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const values = readContactValues(formData)
    const fieldErrors = validateContact(values)

    if (Object.keys(fieldErrors).length > 0) {
      setState({
        status: 'error',
        message: 'Check the highlighted fields and try again.',
        fieldErrors,
        values,
      })
      return
    }

    setIsPending(true)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), requestTimeoutMs)

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      })
      const result = (await response.json()) as ContactState

      if (response.ok && result.status === 'success') {
        form.reset()
        setState({
          status: 'success',
          message: result.message ?? 'Thanks. We have your details.',
        })
      } else {
        setState({
          status: 'error',
          message: result.message ?? 'Something went wrong. Please try again.',
          fieldErrors: result.fieldErrors,
          values,
        })
      }
    } catch {
      setState({
        status: 'error',
        message: 'Could not send your details right now. Please email or WhatsApp us instead.',
        values,
      })
    } finally {
      clearTimeout(timeout)
      setIsPending(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-surface p-6 text-foreground shadow-xl shadow-shadow/50 sm:p-8"
    >
      <h3 className="font-display text-2xl font-semibold tracking-tight">
        Tell us about your project
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Fields marked with <span className="font-bold text-destructive">*</span> are required.
      </p>

      {state.message ? (
        <p
          role={state.status === 'error' ? 'alert' : 'status'}
          className={cn(
            'mt-5 rounded-lg border px-4 py-3 text-sm font-medium',
            state.status === 'error'
              ? 'border-destructive/50 bg-destructive/10 text-destructive'
              : 'border-accent/40 bg-accent/10 text-foreground',
          )}
        >
          {state.message}
        </p>
      ) : null}

      {state.status === 'error' ? (
        <p className="mt-3 text-sm leading-relaxed">
          Or reach us directly:{' '}
          <a
            href={`mailto:${contactDetails.email}`}
            className="font-bold underline decoration-2 underline-offset-4 transition-colors hover:text-accent outline-primary focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {contactDetails.email}
          </a>{' '}
          or{' '}
          <a
            href={contactDetails.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${contactDetails.phone}`}
            className="font-bold underline decoration-2 underline-offset-4 transition-colors hover:text-accent outline-primary focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            WhatsApp
          </a>
        </p>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {formFields.map((field) => (
          <FormField
            key={field}
            field={field}
            error={state.fieldErrors?.[field]}
            defaultValue={state.values?.[field]}
          />
        ))}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-60 sm:col-span-2 outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {isPending ? 'Sending…' : 'Send details'}
          <ArrowUpRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </form>
  )
}

function FormField({
  field,
  error,
  defaultValue,
}: {
  field: ContactField
  error?: string
  defaultValue?: string
}) {
  const inputId = `contact-${field}`
  const errorId = `${inputId}-error`
  const isRequired = requiredContactFields.includes(field)
  const isWide = field === 'businessName'

  return (
    <div className={cn('flex flex-col gap-2', isWide && 'sm:col-span-2')}>
      <label htmlFor={inputId} className="text-sm font-semibold">
        {contactFieldLabels[field]}
        {isRequired ? (
          <span aria-hidden="true" className="text-destructive">
            {' *'}
          </span>
        ) : null}
      </label>
      <input
        id={inputId}
        name={field}
        type={inputTypes[field]}
        inputMode={field === 'website' ? 'url' : undefined}
        autoComplete={autoCompleteValues[field]}
        placeholder={placeholders[field]}
        required={isRequired}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="h-12 w-full rounded-lg border border-line bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors outline-sky focus-visible:border-sky focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-destructive"
      />
      {error ? (
        <p id={errorId} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
