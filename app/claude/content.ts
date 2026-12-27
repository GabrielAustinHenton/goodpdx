// Contact details and prices for the /claude section. Edit here to update every page.
export const PHONE = '541-914-0639'
export const TEL = 'tel:+15419140639'
export const EMAIL = 'gabriel@goodpdx.com'

// Booking calendar shown on /claude/schedule. NEXT_PUBLIC_BOOKING_URL in Vercel overrides it.
// Set it to an empty string to show only the request form.
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? 'https://calendly.com/gabriel-goodpdx/consultation'

// Where every "book a time" button and link goes: straight to the booking calendar.
export const BOOK_HREF = BOOKING_URL || '/claude/schedule'

// The contact form, for people who would rather not use the calendar.
export const FORM_HREF = '/claude/schedule#request'

// Keep in step with the Calendly event's availability (Pacific Time).
export const BOOKING_HOURS = 'Monday to Thursday, 6 to 9 PM, and Sundays, 9 AM to 5 PM'

export type Package = {
  name: string
  setup: string
  launch: string
  monthly: string
  fits: string
  featured?: boolean
  includes: string[]
}

export const PACKAGES: Package[] = [
  {
    name: 'Starter', setup: '$750', launch: '$375', monthly: '$150', fits: 'Owner-run businesses, 1 to 10 people',
    includes: ['Free consultation, online or in person in Oregon', 'Right Claude plan chosen and set up', 'Up to 3 apps connected', '3 automations built (Claude workflows or Power Automate flows)', 'One 60-minute training', 'Monthly 30-minute check-in'],
  },
  {
    name: 'Business', setup: '$1,500', launch: '$750', monthly: '$300', fits: 'Growing teams, 10 to 50 people', featured: true,
    includes: ['Free consultation, online or in person in Oregon', 'Claude Team plan and staff seats set up', 'Microsoft 365 or Google Workspace tune-up', 'Up to 6 apps connected', '6 automations built across Claude and Power Automate', '2 custom skills for your prices, services or rules', 'Two training sessions and a staff cheat sheet', 'Monthly 30-minute check-in'],
  },
  {
    name: 'Full Ops', setup: '$2,500', launch: '$1,250', monthly: '$500', fits: 'Established companies, 50 to 300 people',
    includes: ['Free consultation, online or in person in Oregon', 'Up to 10 apps connected', 'Every automation that fits your business', 'Azure integrations where needed (Entra ID, Logic Apps, Functions)', '5 custom skills', 'Department-by-department staff training', 'Monthly 60-minute business review'],
  },
]

export const INDUSTRIES = [
  { name: 'Plumbing, HVAC, electrical', does: 'Chase overdue invoices, draft quotes and follow-ups, see 30 days of cash before payroll.', apps: 'QuickBooks, Square or Stripe, Google or Microsoft 365' },
  { name: 'Dental and health offices', does: 'Payroll planning, month-end close for your accountant, vendor contract review, new-patient promos. Business side only: patient records stay out.', apps: 'QuickBooks, Gusto, Microsoft 365' },
  { name: 'Salons, barbers, spas', does: 'Spot slow days in your sales and get a promo plus a Canva graphic ready to post.', apps: 'Square, Canva, Google' },
  { name: 'Restaurants, cafes, food carts', does: 'Margins by menu item, weekly specials posts, supplier invoice tracking.', apps: 'Square, QuickBooks, Canva' },
  { name: 'Retail and online shops', does: 'Product descriptions, campaigns from sales history, customer emails.', apps: 'Shopify, Stripe or PayPal, HubSpot' },
  { name: 'Real estate, cleaning, landscaping', does: 'Lead follow-ups, listing copy, quote templates, contract checks before signing.', apps: 'Google, HubSpot, Docusign, QuickBooks or Xero' },
]

export const ADDONS: [string, string][] = [
  ['Extra custom skill', '$250'],
  ['Extra app connection', '$150'],
  ['Extra automation or Power Automate flow', '$250'],
  ['Extra training session', '$200'],
]
