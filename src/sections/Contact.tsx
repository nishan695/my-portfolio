import { useState, type FormEvent } from 'react'
import { motion, type Variants } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { Container } from '@/components/layout'
import { Button, GitHubIcon, LinkedInIcon, WhatsAppIcon } from '@/components/ui'
import { CONTACT_CONTENT, SITE_IDENTITY } from '@/data'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib'

const revealGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const revealItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

const WEB3FORMS_ACCESS_KEY = 'cddf8008-e66e-430d-a837-403325ce0823'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [honey, setHoney] = useState('')
  const [status, setStatus] = useState<SubmitState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_IDENTITY.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (honey) return

    setStatus('submitting')
    setErrorMessage('')

    try {
      const formData = new FormData()
      formData.append('access_key', WEB3FORMS_ACCESS_KEY)
      formData.append('name', name)
      formData.append('email', email)
      formData.append('message', message)
      formData.append('subject', `Portfolio message from ${name}`)
      formData.append('from_name', 'Nishan Singh Portfolio')

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      const data = (await response.json()) as {
        success?: boolean
        message?: string
      }
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Submission failed')
      }

      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
    } catch (error) {
      setStatus('error')
      const rawMessage = error instanceof Error ? error.message : ''
      const isNetworkError =
        !rawMessage ||
        rawMessage === 'Submission failed' ||
        /failed to fetch|networkerror|load failed/i.test(rawMessage)

      setErrorMessage(
        isNetworkError
          ? 'Could not reach the form service (it may be blocked by a browser extension or network). Please use WhatsApp or open in your email app.'
          : rawMessage,
      )
    }
  }

  const whatsappHref = SITE_IDENTITY.whatsappUrl
    ? `${SITE_IDENTITY.whatsappUrl}?text=${encodeURIComponent("Hi Nishan, I visited your portfolio and would like to connect.")}`
    : undefined

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border-subtle bg-bg-primary py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <motion.div
            variants={revealGroup}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col justify-between gap-8"
          >
            <div>
              <motion.p
                variants={revealItem}
                className="font-mono text-xs font-medium tracking-wider text-accent-hover uppercase"
              >
                {CONTACT_CONTENT.eyebrow}
              </motion.p>
              <motion.h2
                id="contact-title"
                variants={revealItem}
                className="mt-3 max-w-[16ch] text-headline font-bold text-text-primary"
              >
                {CONTACT_CONTENT.headline}
              </motion.h2>
              <motion.p
                variants={revealItem}
                className="mt-4 max-w-[44ch] text-sm leading-relaxed text-text-secondary sm:text-base"
              >
                {CONTACT_CONTENT.description}
              </motion.p>
            </div>

            <motion.div variants={revealItem} className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_IDENTITY.email}`}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-border-default bg-bg-secondary px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-border-strong hover:bg-bg-tertiary"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-accent-hover" />
                  <span>{SITE_IDENTITY.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-default bg-bg-secondary px-3.5 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-strong hover:text-text-primary"
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="h-3.5 w-3.5 text-accent-hover" />
                      <span className="text-accent-hover">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-accent-border bg-accent-subtle px-3.5 py-2 text-xs font-medium text-accent-hover transition-colors duration-150 hover:bg-accent/20"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}

                {SITE_IDENTITY.phone && (
                  <a
                    href={`tel:${SITE_IDENTITY.phone}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary/60 px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-default hover:text-text-primary"
                  >
                    <Phone aria-hidden="true" className="h-3.5 w-3.5 text-accent-hover" />
                    <span>{SITE_IDENTITY.phone}</span>
                  </a>
                )}

                <a
                  href={SITE_IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary/60 px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-default hover:text-text-primary"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>

                {SITE_IDENTITY.linkedinUrl && (
                  <a
                    href={SITE_IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary/60 px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-default hover:text-text-primary"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>

          <motion.form
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            onSubmit={handleSubmit}
            className="rounded-xl border border-border-default bg-bg-secondary p-6 sm:p-8"
          >
            {/* Honeypot for spam bots */}
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(event) => setHoney(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {status === 'success' ? (
              <div className="flex min-h-[260px] flex-col items-start justify-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-accent-subtle text-accent-hover">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">
                  Message sent
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
                  Thanks for reaching out. Your message has been delivered—I&apos;ll
                  get back to you soon.
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setStatus('idle')}
                  className="mt-2"
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-lg border border-border-default bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-hover focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-border-default bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-hover focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tell me about what you're building..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-border-default bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-hover focus:outline-none"
                  />
                </div>

                {status === 'error' && (
                  <div role="alert" className="space-y-2">
                    <p className="text-xs text-red-400">{errorMessage}</p>
                    <a
                      href={`mailto:${SITE_IDENTITY.email}?subject=${encodeURIComponent(`Portfolio message from ${name || 'visitor'}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-hover hover:underline"
                    >
                      <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Open pre-filled email instead</span>
                    </a>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2
                          aria-hidden="true"
                          className="h-3.5 w-3.5 animate-spin"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <Send aria-hidden="true" className="h-3.5 w-3.5" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </Container>
    </section>
  )
}
