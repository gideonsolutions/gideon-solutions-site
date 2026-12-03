/**
 * The products Gideon Solutions builds — the one list the home page, the
 * footer, the contact form and the sitemap read, so a product is added or
 * described in exactly one place.
 *
 * The blurbs are what each product's own site says about itself, shortened;
 * they carry no prices, because prices live on the product sites and drift.
 */

/**
 * live        — open to the public on its own site
 * waitlist    — its own site is up, taking names
 * development — being built; no site of its own yet, so its card points at
 *               the contact page
 */
export type ProductStatus = "live" | "waitlist" | "development";

export interface Product {
  /** URL slug used for anchors and keys. */
  key: string;
  name: string;
  /** One line — what it is. */
  tagline: string;
  /** Two or three sentences — who it is for and what it does. */
  description: string;
  /** The product's own site, or a path on this one while it has none. */
  href: string;
  status: ProductStatus;
  /** True for the products the home page leads with; the rest are listed under Other projects. */
  lead?: boolean;
  /** Tailwind classes for the card's accent (icon tile + hover ring). */
  accent: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    key: "tax",
    name: "Gideon Tax",
    tagline: "Honest IRS e-file for individuals, businesses and tax professionals",
    description:
      "The individual return (Form 1040), the excise returns (Forms 2290, 720 and 8849), the employment-tax series (Forms 940–945) and more, e-filed straight to the IRS, with information returns on the way. Prices are stated before you start, every return is checked before you pay, and a person reviews what the software cannot.",
    href: "https://www.gideontax.com/",
    status: "live",
    lead: true,
    accent: "bg-blue-600",
  },
  {
    key: "trucker-tax",
    name: "Gideon Trucker Tax",
    tagline: "Form 2290 and Schedule 6 refunds, for truckers, in English and Spanish",
    description:
      "The Heavy Highway Vehicle Use Tax without the upsells: file Form 2290, get your stamped Schedule 1, renew next year in one click, and claim a Form 8849 refund when a truck is sold, destroyed, stolen or driven under the mileage limit.",
    href: "https://www.gideontruckertax.com/",
    status: "live",
    lead: true,
    accent: "bg-amber-600",
  },
  {
    key: "keep",
    name: "Gideon Keep",
    tagline: "The durable memory of your tax life",
    description:
      "Tax forms are temporary; your tax history shouldn't be. Keep retains, verifies and structures the facts, documents, relationships and carryforwards a return is built from, so each January starts from what is already known. Open in early access, and free for now.",
    href: "https://www.gideonkeep.com/",
    status: "live",
    lead: true,
    accent: "bg-emerald-600",
  },
  {
    key: "steward",
    name: "Gideon Steward",
    tagline: "Know what's due, what's saved, what's safe to spend",
    description:
      "Money, bills, documents and deadlines in one calm place, before any of them become emergencies. Built on the idea of stewardship: taking care of what you've been given. No ads, no upsells, a free month to start.",
    href: "https://www.gideonsteward.com/",
    status: "live",
    accent: "bg-violet-600",
  },
  {
    key: "tasks",
    name: "Gideon Tasks",
    tagline: "A trustworthy task marketplace for your community",
    description:
      "A marketplace for everyday work — errands, repairs, tutoring, tax prep — open to anyone in the US. Sign up and confirm your email address; Stripe checks your card when you book someone, and your identity before you take on work. Payments are held in escrow under one published fee that falls as the community grows, and Gideon Clerk, our own help with forms, applications and online accounts, is booked there too.",
    href: "https://www.gideontasks.com/",
    status: "live",
    accent: "bg-rose-600",
  },
  {
    key: "lantern",
    name: "Gideon Lantern",
    tagline: "Keep the light on, even when you cannot",
    description:
      "A weekly “Are you okay?” email. If you stop answering, and the reminders go unanswered too, the private message you prepared goes once to the people you chose. Continuity instructions for an emergency — not a will, and not proof of anything.",
    href: "https://gideonlantern.com/",
    status: "live",
    accent: "bg-sky-700",
  },
  {
    key: "hearth",
    name: "Gideon Hearth",
    tagline: "Payroll for the person who works in your home",
    description:
      "For North Carolina families who employ a nanny, a caregiver or a housekeeper: every payday worked out with its pay stub, the unemployment reports each quarter, and the W-2 and Schedule H at year end. Your records never leave your browser. The check and the payday calculator are free, and the quarterly and year-end paperwork is available now, with one payment per household for each tax year.",
    href: "https://www.gideonhearth.com/",
    status: "live",
    lead: true,
    accent: "bg-orange-700",
  },
  {
    key: "books",
    name: "Gideon Books",
    tagline: "Open-source accounting for a small business and its accountant",
    description:
      "Double-entry books from the first invoice to the period close: sales and bills, bank reconciliation, inventory, fixed assets, payroll import, sales tax and multiple currencies, with every total traceable to its transactions. The core is open source and runs on your own server; a hosted version is planned.",
    href: "/contact",
    status: "development",
    accent: "bg-teal-700",
  },
  {
    key: "alice",
    name: "Alice",
    tagline: "She knows who you should talk to",
    description:
      "A salon for founders, mathematicians, scientists, engineers and independent scholars. Talk privately with Alice about an unfinished problem; when someone else's work might help, she proposes an introduction that happens only if both of you approve exactly what is shared. Free to join.",
    href: "https://withalice.app/",
    status: "live",
    accent: "bg-stone-700",
  },
  {
    key: "professionals",
    name: "Gideon for Professionals",
    tagline: "Custom software, AI solutions and ready-made tools for small businesses",
    description:
      "For local small businesses and independent contractors: software made for one business, AI solutions that take on the repetitive work, and ready-made tools for the needs many businesses share. New, starting at Gideon Open Day in Charlotte; custom work is quoted in writing before it starts.",
    href: "/professionals",
    status: "development",
    accent: "bg-indigo-700",
  },
] as const;

/** What the home page leads with, in order. */
export const LEAD_PRODUCTS = PRODUCTS.filter((p) => p.lead);

/** Everything else, listed under Other projects. */
export const OTHER_PRODUCTS = PRODUCTS.filter((p) => !p.lead);

/** Whether a product's link leaves this site (and so opens in a new tab). */
export const isExternal = (p: Product) => /^https?:\/\//.test(p.href);

/* ── How to reach a person ────────────────────────────────────────────────────
 * The same facts the product sites publish (their source of record is
 * gideon-tax-site's packages/shared/src/contact.ts). Publishing the address is
 * deliberate: a company that files people's taxes should be willing to say
 * where it is.
 */
export const LEGAL_ENTITY = "Gideon Solutions, LLC";
export const CONTACT_NAME = "Ian Joiner";
export const CONTACT_EMAIL = "ian@gideonsolutions.us";
export const ADDRESS = {
  street1: "1324 Colgher St",
  city: "Charlotte",
  state: "NC",
  zip: "28227",
} as const;
export const ADDRESS_ONE_LINE = `${ADDRESS.street1}, ${ADDRESS.city}, ${ADDRESS.state} ${ADDRESS.zip}`;
export const SITE_URL = "https://gideonsolutions.us";
