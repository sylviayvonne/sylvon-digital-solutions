import { NextResponse } from 'next/server'
import {
  contactFieldLabels,
  contactFields,
  readContactValues,
  validateContact,
  type ContactValues,
} from '../../../lib/contact'
import { contactDetails } from '../../../lib/content'

const resendEndpoint = 'https://api.resend.com/emails'
const sendTimeoutMs = 10000

// Until a custom domain is verified in Resend, the shared sender can only deliver to
// the Resend account owner's inbox (sylvontech5@gmail.com).
const fromAddress =
  process.env.CONTACT_FROM_EMAIL || 'Sylvon Digital Solutions <onboarding@resend.dev>'
const toAddress = process.env.CONTACT_TO_EMAIL || contactDetails.email

function buildMessage(values: ContactValues) {
  const lines = contactFields.map(
    (field) => `${contactFieldLabels[field]}: ${values[field] || '—'}`,
  )

  return {
    from: fromAddress,
    to: [toAddress],
    reply_to: values.email,
    subject: `New project enquiry from ${values.businessName.replace(/[\r\n]+/g, ' ')}`,
    text: ['New enquiry from the Sylvon Digital Solutions website.', '', ...lines].join('\n'),
  }
}

export async function POST(request: Request) {
  let formData: FormData

  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json(
      { status: 'error', message: 'Could not read the submitted form.' },
      { status: 400 },
    )
  }

  const values = readContactValues(formData)
  const fieldErrors = validateContact(values)

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Check the highlighted fields and try again.',
        fieldErrors,
      },
      { status: 422 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.error('Contact form email not sent: RESEND_API_KEY is not configured.')
  } else {
    try {
      const response = await fetch(resendEndpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(buildMessage(values)),
        cache: 'no-store',
        signal: AbortSignal.timeout(sendTimeoutMs),
      })
      const result = (await response.json().catch(() => null)) as {
        id?: string
        message?: string
      } | null

      if (response.ok && result?.id) {
        return NextResponse.json({
          status: 'success',
          message: "Thanks! Your message is on its way to our inbox. We'll be in touch shortly.",
        })
      }

      console.error(
        'Contact form email rejected by Resend:',
        response.status,
        result?.message ?? 'no message returned',
      )
    } catch (error) {
      console.error('Contact form email failed:', error)
    }
  }

  return NextResponse.json(
    {
      status: 'error',
      message: `We couldn't send your details automatically. Please email ${contactDetails.email} or message us on WhatsApp.`,
    },
    { status: 502 },
  )
}
