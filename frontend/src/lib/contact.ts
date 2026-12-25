/** MonPhy's public contact address (never a private one). */
export const CONTACT_EMAIL = 'monphy.physics@gmail.com'

/** A link that opens the student's email app with the letter started. */
export const mailTo = (subject: string, body = '') =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`
