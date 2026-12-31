// The contact form's rules. The form uses them in the browser to guide the person,
// and server/contact.js uses the same limits and patterns before it sends the email.
export const limits = { name: 100, email: 200, phone: 40, zip: 10, service: 100, property: 20, message: 5000 }
export const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/
export const zipPattern = /^\d{5}(-\d{4})?$/

// What to tell the person about one field, or '' when it is fine.
export function fieldError(key, value) {
  const text = typeof value === 'string' ? value.trim() : ''
  if (key === 'name') return text.length >= 2 && /\p{L}/u.test(text) ? '' : 'Enter your full name.'
  if (key === 'phone') {
    if (!text) return 'Enter your phone number.'
    const digits = text.replace(/\D/g, '')
    // A US number, with or without the 1 in front.
    const usNumber = digits.length === 10 || (digits.length === 11 && digits[0] === '1')
    return usNumber && /^[\d\s().+-]+$/.test(text) ? '' : 'Enter a 10-digit phone number.'
  }
  if (key === 'email') {
    if (!text) return 'Enter your email address.'
    return emailPattern.test(text) ? '' : 'Enter a valid email address, like you@example.com.'
  }
  if (key === 'zip') {
    if (!text) return 'Enter your ZIP code.'
    return zipPattern.test(text) ? '' : 'Enter a 5-digit ZIP code.'
  }
  if (key === 'message') return text ? '' : 'Tell us what is happening.'
  return ''
}
