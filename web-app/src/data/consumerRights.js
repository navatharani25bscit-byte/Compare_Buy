export const CATEGORIES = [
  'Electronics',
  'Home Appliances',
  'Groceries & Essentials',
  'Fashion & Footwear',
  'Health & Wellness',
  'Furniture & Living',
  'Services & Subscriptions',
  'Other',
];

export const STATUTORY_RIGHTS = [
  {
    id: 'safety',
    icon: 'ShieldCheck',
    tone: 'primary',
    title: 'Right to Safety',
    summary:
      'Protection against goods, services, or hazardous products that endanger life, health, or property.',
    example:
      'A heater with frayed wiring or packaged food past its expiry date must not be sold as safe for use.',
    tip: 'Verify BIS/ISI, FSSAI, or safety certifications on appliances, food, and electronics before checkout.',
  },
  {
    id: 'informed',
    icon: 'Info',
    tone: 'gold',
    title: 'Right to be Informed',
    summary:
      'Clear disclosure of quality, quantity, potency, purity, standard, MRP, manufacturing date, and total price.',
    example:
      'The seller must disclose full landed cost, GST, shipping fees, expiry, and manufacturer details before payment.',
    tip: 'Always capture a screenshot showing full pricing, GST, delivery fees, and seller details.',
  },
  {
    id: 'choose',
    icon: 'ListChecks',
    tone: 'accent',
    title: 'Right to Choose',
    summary:
      'Access to a variety of goods and services at competitive prices without forced bundling or pressure.',
    example:
      'You may pick between brands, pack sizes, and sellers without being forced to buy an unwanted add-on.',
    tip: 'Compare at least two sellers side by side using effective unit cost rather than headline discounts.',
  },
  {
    id: 'heard',
    icon: 'MessageSquare',
    tone: 'success',
    title: 'Right to be Heard',
    summary:
      'Assurance that consumer grievances and concerns will receive due consideration at appropriate forums.',
    example:
      'A written complaint about a defective product must be acknowledged and considered by the seller or forum.',
    tip: 'Put complaints in writing via email or the platform grievance portal so you have a dated trail.',
  },
  {
    id: 'redressal',
    icon: 'Gavel',
    tone: 'coral',
    title: 'Right to Seek Redressal',
    summary:
      'Fair settlement against unfair trade practices, restrictive trade practices, or defective goods/deficient services.',
    example:
      'You can seek repair, replacement, or refund through the seller, NCH, or the appropriate Consumer Commission.',
    tip: 'Preserve invoices, comparison records, unboxing photos, and chat logs to substantiate claims.',
  },
  {
    id: 'education',
    icon: 'BookOpen',
    tone: 'warning',
    title: 'Right to Consumer Education',
    summary:
      'Knowledge and skills needed to make informed, lawful purchasing decisions throughout life.',
    example:
      'Understanding MRP rules, warranty terms, and return policies helps you avoid misleading offers.',
    tip: 'Learn the difference between seller warranty, brand warranty, and statutory consumer protection.',
  },
];

export const REDRESSAL_STEPS = [
  {
    step: '01',
    title: 'Preserve Your Evidence Pack',
    description:
      'Save the GST invoice/bill, payment confirmation, product listing screenshot, comparison record, delivery label, and photos or videos of any defect.',
  },
  {
    step: '02',
    title: 'Raise a Written Complaint with Seller / Grievance Officer',
    description:
      'Under E-Commerce Rules, platforms appoint a Grievance Officer. Send a calm written notice quoting your order ID, issue summary, and desired resolution (refund, repair, or replacement).',
  },
  {
    step: '03',
    title: 'Escalate to National Consumer Helpline (NCH)',
    description:
      'For pre-litigation mediation, register your grievance via toll-free 1915, WhatsApp +91 8800001915, or consumerhelpline.gov.in with your evidence attached.',
  },
  {
    step: '04',
    title: 'File Formally via e-Jagriti (Consumer Commission)',
    description:
      'If unresolved, file a consumer complaint electronically on e-jagriti.gov.in (which integrates the earlier e-Daakhil workflow) in the commission matching the value paid.',
  },
];

export const JURISDICTION_TIERS = [
  {
    tier: 'District Consumer Commission',
    limit: 'Up to ₹50 Lakhs',
    basis: 'Value of goods or services paid as consideration',
    filing: 'Online via e-Jagriti or in person at District Commission',
  },
  {
    tier: 'State Consumer Commission',
    limit: 'More than ₹50 Lakhs to ₹2 Crores',
    basis: 'Value of goods or services paid as consideration',
    filing: 'Online via e-Jagriti or State Commission registry',
  },
  {
    tier: 'National Commission (NCDRC)',
    limit: 'More than ₹2 Crores',
    basis: 'Value of goods or services paid as consideration',
    filing: 'Online via e-Jagriti or NCDRC registry',
  },
];

export const RED_FLAGS = [
  {
    title: 'Hidden Checkout Fees & Inflated Shipping',
    detail:
      'A low advertised price can become more expensive than a retail store once handling, packaging, convenience, or shipping fees are added at checkout.',
  },
  {
    title: 'Refusal to Issue a Written Tax Invoice',
    detail:
      'Buying without a proper invoice weakens warranty claims, return eligibility, and proof of consideration paid during a dispute.',
  },
  {
    title: 'Misleading Pack Sizes (Unit Price Distortion)',
    detail:
      'Compare ₹ per kg, ₹ per litre, or ₹ per piece instead of comparing packet totals directly. Smaller "offer" packs can quietly cost more per unit.',
  },
  {
    title: 'Short or Vague Return / Warranty Terms',
    detail:
      'Unverified third-party sellers sometimes list "non-returnable" or "seller-only warranty" clauses. Always confirm authorized service center coverage.',
  },
  {
    title: 'Overcharging Above MRP',
    detail:
      'Retailers cannot legally charge above the printed Maximum Retail Price (MRP) inclusive of taxes for packaged goods.',
  },
  {
    title: 'Urgency & Off-Platform Payment Links',
    detail:
      'Beware of countdown pressure tactics or requests to pay via personal UPI links outside an authorized checkout flow.',
  },
];

export const OFFICIAL_PORTALS = [
  {
    name: 'National Consumer Helpline (NCH)',
    handle: '1915 / 1800-11-4000',
    subtitle: 'Pre-litigation grievance registration • 8:00 AM–8:00 PM (excl. national holidays) • WhatsApp: +91 8800001915',
    url: 'https://consumerhelpline.gov.in',
  },
  {
    name: 'e-Jagriti Portal (formerly e-Daakhil)',
    handle: 'e-jagriti.gov.in',
    subtitle: 'Official online filing and tracking of complaints before District, State, and National Consumer Commissions',
    url: 'https://e-jagriti.gov.in',
  },
  {
    name: 'Dept. of Consumer Affairs',
    handle: 'consumeraffairs.gov.in',
    subtitle: 'Statutory notifications, Consumer Protection Act 2019 resources, and E-Commerce Rules updates',
    url: 'https://consumeraffairs.gov.in',
  },
];

export const PRE_PURCHASE_CHECKLIST = [
  'Compared total landed cost (price after discount + GST + shipping/handling)',
  'Verified effective price per unit (₹/kg, ₹/L, ₹/piece)',
  'Checked seller rating, business name, and grievance contact details',
  'Confirmed official brand warranty duration and nearest service center',
  'Read the return, exchange, cancellation, and refund policy before paying',
  'Verified that a written GST invoice or digital receipt will be issued',
  'Checked MRP and statutory certifications (BIS/ISI, FSSAI, BEE where applicable)',
  'Saved a dated screenshot of the offer listing and saved record in CompareBuy',
];

export const CPA_OVERVIEW = [
  {
    icon: 'ScrollText',
    tone: 'primary',
    title: 'Modern Consumer Law',
    text: 'The Consumer Protection Act, 2019 replaced the 1986 Act and came into force on 20 July 2020 to cover modern retail, digital marketplaces, and services.',
  },
  {
    icon: 'ShieldCheck',
    tone: 'gold',
    title: 'Who Is Protected',
    text: 'Covers buyers of goods and services for personal, household, or domestic use, whether purchased online or offline, for consideration paid or promised.',
  },
  {
    icon: 'Scale',
    tone: 'accent',
    title: 'Stronger Remedies',
    text: 'Provides repair, replacement, refund, compensation for loss or injury, product liability claims, recall directions, and penal action against unfair practices.',
  },
  {
    icon: 'Landmark',
    tone: 'success',
    title: 'Regulatory & Digital Framework',
    text: 'Establishes the Central Consumer Protection Authority, Consumer Protection Councils, mandatory e-commerce grievance redressal, and online filing via e-Jagriti.',
  },
];

export const CONSUMER_RESPONSIBILITIES = [
  'Verify the seller, GST invoice, MRP, manufacturing/expiry dates, and BIS/ISI/FSSAI marks before paying.',
  'Read the full terms of sale, warranty coverage, return window, cancellation, and refund policy first.',
  'Compare true landed cost and effective unit price rather than trusting headline discount percentages.',
  'Keep dated proof: invoices, payment receipts, offer screenshots, delivery labels, and unboxing photos.',
  'Use traceable payment methods and avoid personal UPI links or off-platform payment requests.',
  'Raise complaints promptly, calmly, and truthfully through the seller and official redressal channels.',
];

export const PROTECTION_MECHANISMS = [
  {
    icon: 'PhoneCall',
    tone: 'primary',
    title: 'National Consumer Helpline (1915)',
    text: 'Pre-litigation grievance registration and mediation via 1915, WhatsApp +91 8800001915, or consumerhelpline.gov.in.',
  },
  {
    icon: 'Gavel',
    tone: 'gold',
    title: 'Consumer Commissions & e-Jagriti',
    text: 'District, State, and National Commissions adjudicate complaints and award remedies; file and track cases online at e-jagriti.gov.in.',
  },
  {
    icon: 'Handshake',
    tone: 'success',
    title: 'Mediation & Conciliation',
    text: 'A faster, low-cost, non-adversarial path where a neutral mediator helps both sides reach a voluntary settlement.',
  },
  {
    icon: 'Landmark',
    tone: 'accent',
    title: 'Central Consumer Protection Authority',
    text: 'Regulates misleading advertisements, unfair trade practices, and consumer safety, with powers to investigate, impose penalties, and order recalls.',
  },
  {
    icon: 'Globe',
    tone: 'coral',
    title: 'E-Commerce Grievance Officer',
    text: 'Marketplaces and e-commerce entities must publish a Grievance Officer and address written consumer complaints within the prescribed timeline.',
  },
  {
    icon: 'ShieldAlert',
    tone: 'warning',
    title: 'Product Liability & Collective Action',
    text: 'Consumers may claim compensation for defective or hazardous products, and multiple affected buyers can file a collective complaint.',
  },
];

export const UNFAIR_PRACTICE_GUIDE = [
  {
    icon: 'IndianRupee',
    tone: 'gold',
    title: 'Overcharging',
    whatItMeans:
      'Charging more than the printed MRP (inclusive of taxes) or adding undisclosed fees, inflated shipping, or forced add-ons at checkout.',
    warningSign: 'A ₹999 MRP product billed at ₹1,149 after hidden "handling" or "convenience" charges.',
    lawfulStep:
      'Save the MRP label and checkout screenshot, write to the seller / Grievance Officer demanding a refund of the excess, then register on National Consumer Helpline (1915) or e-Jagriti with your invoice.',
  },
  {
    icon: 'PackageX',
    tone: 'coral',
    title: 'Defective Products',
    whatItMeans:
      'Supplying goods that are damaged, expired, unsafe, incomplete, or do not perform the purpose they were sold for.',
    warningSign: 'A new appliance that fails within days or a sealed food pack past its expiry date.',
    lawfulStep:
      'Record an unboxing video and photos, claim repair, replacement, or refund under warranty and the seller return policy, and escalate with the invoice to NCH or the Consumer Commission for compensation.',
  },
  {
    icon: 'Megaphone',
    tone: 'accent',
    title: 'Misleading Advertisements',
    whatItMeans:
      'False or exaggerated claims about price, discount, quality, certification, or benefits that induce a purchase.',
    warningSign: '"50% off" banners where the MRP is inflated, or fake BIS/FSSAI claims on packaging.',
    lawfulStep:
      'Capture the dated ad, listing URL, and price history; complain to the platform Grievance Officer and report misleading advertising to the Central Consumer Protection Authority via consumeraffairs.gov.in or the NCH.',
  },
  {
    icon: 'ReceiptText',
    tone: 'primary',
    title: 'Incorrect Billing',
    whatItMeans:
      'Wrong quantity or item billed, duplicate charges, incorrect GST/tax calculation, or refusal to issue a written tax invoice.',
    warningSign: 'Two units charged when one was delivered, or a bill that omits GSTIN and itemised tax.',
    lawfulStep:
      'Reconcile the bill with your order and payment receipt, request a corrected GST invoice and refund in writing, and escalate with both documents to the Grievance Officer, NCH, or e-Jagriti.',
  },
  {
    icon: 'Ban',
    tone: 'warning',
    title: 'Unfair Trade Practices',
    whatItMeans:
      'Forced bundling, coercive or deceptive dark patterns, arbitrary refusal of lawful returns, or restrictive terms imposed by sellers.',
    warningSign: 'Pre-ticked add-ons, "non-returnable" labels on defective goods, or pressure to pay off-platform.',
    lawfulStep:
      'Preserve screenshots, chat records, and payment proof; send a written complaint demanding fair resolution, then pursue mediation through NCH or file a complaint before the appropriate Consumer Commission.',
  },
];
