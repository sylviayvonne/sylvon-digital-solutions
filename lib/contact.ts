export const contactFields = ['businessName', 'email', 'phone', 'website', 'location'] as const

export type ContactField = (typeof contactFields)[number]
export type ContactValues = Record<ContactField, string>
export type ContactFieldErrors = Partial<Record<ContactField, string>>

export type ContactState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  fieldErrors?: ContactFieldErrors
  values?: ContactValues
}

export const contactFieldLabels: Record<ContactField, string> = {
  businessName: 'Business name',
  email: 'Email',
  phone: 'Phone',
  website: 'Website',
  location: 'Location',
}

export const requiredContactFields: ContactField[] = ['businessName', 'email']

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[+\d\s().-]+$/

export function readContactValues(formData: FormData): ContactValues {
  return Object.fromEntries(
    contactFields.map((field) => [field, String(formData.get(field) ?? '').trim()]),
  ) as ContactValues
}

function isValidWebsite(value: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    return url.hostname.includes('.')
  } catch {
    return false
  }
}

export function validateContact(values: ContactValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {}

  if (!values.businessName) {
    errors.businessName = 'Enter your business name.'
  } else if (values.businessName.length > 120) {
    errors.businessName = 'Keep the business name under 120 characters.'
  }

  if (!values.email) {
    errors.email = 'Enter your email address.'
  } else if (values.email.length > 254 || !emailPattern.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (values.phone && (values.phone.length > 30 || !phonePattern.test(values.phone))) {
    errors.phone = 'Enter a valid phone number.'
  }

  if (values.website && (values.website.length > 200 || !isValidWebsite(values.website))) {
    errors.website = 'Enter a valid website address.'
  }

  if (values.location.length > 120) {
    errors.location = 'Keep the location under 120 characters.'
  }

  return errors
}
