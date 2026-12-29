'use client'

import { MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { contactDetails } from '../lib/content'
import { cn } from '../lib/utils'

const quickReplies = [
  'I need a new website',
  'Help with a WordPress site',
  'Custom software for my business',
  'Website maintenance or hosting',
]

const defaultMessage = 'Hi Sylvon Digital Solutions, I would like to talk about a project.'

function whatsappLink(message: string) {
  const text = message.trim() || defaultMessage
  return `${contactDetails.whatsappUrl}?text=${encodeURIComponent(text)}`
}

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const panelId = useId()
  const launcherRef = useRef<HTMLButtonElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!isOpen) return

    textareaRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        launcherRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <section
          id={panelId}
          role="dialog"
          aria-label="Chat with Sylvon Digital Solutions"
          className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-line bg-surface text-foreground shadow-2xl shadow-shadow/60"
        >
          <header className="flex items-center gap-3 border-b border-line bg-primary px-4 py-3.5 text-primary-foreground">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-accent font-display text-lg font-bold text-accent-foreground"
            >
              S
            </span>
            <div className="min-w-0">
              <p className="font-display text-base font-semibold leading-tight">
                Chat with Sylvon
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-primary-foreground/80">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                WhatsApp chat
              </p>
            </div>
          </header>

          <div className="flex flex-col gap-3 px-4 py-4">
            <p className="max-w-[88%] self-start rounded-2xl rounded-bl-sm border border-line bg-background px-3.5 py-2.5 text-sm leading-relaxed">
              Hi there! Tell us what you&apos;re working on and we&apos;ll pick it up on WhatsApp.
            </p>

            <ul className="flex flex-wrap gap-2" aria-label="Quick replies">
              {quickReplies.map((reply) => (
                <li key={reply}>
                  <button
                    type="button"
                    onClick={() => {
                      setMessage(reply)
                      textareaRef.current?.focus()
                    }}
                    className="rounded-full border border-line bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-sky hover:text-sky outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {reply}
                  </button>
                </li>
              ))}
            </ul>

            <form onSubmit={handleSubmit} className="mt-1 flex flex-col gap-2.5">
              <label htmlFor={`${panelId}-message`} className="sr-only">
                Your message
              </label>
              <textarea
                ref={textareaRef}
                id={`${panelId}-message`}
                rows={3}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message…"
                className="w-full resize-none rounded-xl border border-line bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 transition-colors outline-sky focus-visible:border-sky focus-visible:outline-2 focus-visible:outline-offset-2"
              />
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                Continue on WhatsApp
              </button>
              <a
                href={contactDetails.phoneHref}
                aria-label={`Call ${contactDetails.phone}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-foreground transition-colors hover:border-sky hover:text-sky outline-sky focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Phone aria-hidden="true" className="size-4" />
                Call
              </a>
            </form>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Your message opens in WhatsApp, where a real person replies.
            </p>
          </div>
        </section>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface font-semibold text-foreground shadow-lg shadow-shadow/60 transition-colors hover:border-accent hover:text-accent outline-sky focus-visible:outline-2 focus-visible:outline-offset-2',
          isOpen ? 'size-12' : 'h-12 px-5 text-sm',
        )}
      >
        {isOpen ? (
          <>
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">Close chat</span>
          </>
        ) : (
          <>
            <MessageCircle aria-hidden="true" className="size-5 text-accent" />
            Chat with us
          </>
        )}
      </button>
    </div>
  )
}
