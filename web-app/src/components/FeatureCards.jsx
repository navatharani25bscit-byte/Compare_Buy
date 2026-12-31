import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

export default function FeatureCards({
  recordsCount = 0,
  wishlistCount = 0,
  invoiceRate = 0,
  onNavigate,
  title = 'Core Platform Features',
  subtitle = 'Everything you need to compare real prices, organize purchase proof, and understand your rights.',
}) {
  const cards = [
    {
      id: 'comparison',
      eyebrow: 'Smart Evaluator',
      title: 'Product Comparison',
      description:
        'Look past flashy discounts. Compare Option A vs Option B by final landed cost in INR, pack size, warranty, return window, and GST invoice status.',
      icon: ArrowLeftRight,
      tone: 'teal',
      pill: '60/15/15/10 Score Model',
      highlights: [
        'Instant GST, discount & shipping math',
        'Effective unit cost (₹/kg, ₹/L, ₹/pc)',
        'Automatic protection & invoice risk flags',
      ],
      ctaLabel: 'Open Compare Studio',
      target: 'compare',
      secondaryLabel: 'Analytics',
      secondaryTarget: 'analytics',
    },
    {
      id: 'purchases',
      eyebrow: 'Evidence Vault',
      title: 'Purchase Management',
      description:
        'Keep every buying decision documented offline with seller details, invoice checks, search filters, wishlist tracking, and exportable backups.',
      icon: ShoppingBag,
      tone: 'gold',
      pill: `${recordsCount} record${recordsCount === 1 ? '' : 's'} · ${invoiceRate}% invoiced`,
      highlights: [
        'Search & filter by category or invoice',
        'One-click CSV & JSON backup exports',
        `Wishlist price watch (${wishlistCount} saved)`,
      ],
      ctaLabel: 'Manage Purchases',
      target: 'purchases',
      secondaryLabel: 'Wishlist',
      secondaryTarget: 'wishlist',
    },
    {
      id: 'rights',
      eyebrow: 'Legal Awareness',
      title: 'Consumer Rights',
      description:
        'Understand your lawful protections under India’s Consumer Protection Act, 2019 with step-by-step redressal guidance and official portals.',
      icon: ShieldCheck,
      tone: 'indigo',
      pill: 'CPA 2019 · Helpline 1915',
      highlights: [
        'All 6 statutory Indian consumer rights',
        '2021 revised commission limits table',
        'NCH 1915 & e-Jagriti filing guide',
      ],
      ctaLabel: 'Explore Consumer Rights',
      target: 'rights',
      secondaryLabel: 'Checklist',
      secondaryTarget: 'rights',
    },
  ];

  return (
    <section className="feature-section" aria-label={title}>
      <div className="feature-section-head">
        <div>
          <span className="feature-eyebrow-tag">
            <Sparkles size={13} />
            <span>CompareBuy Toolkit</span>
          </span>
          <h2 className="section-heading" style={{ marginBottom: 4, marginTop: 8 }}>
            {title}
          </h2>
          <p className="card-muted">{subtitle}</p>
        </div>
      </div>

      <div className="feature-cards-grid">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <article
              key={card.id}
              className={`feature-card feature-card--${card.tone}`}
              style={{ '--stagger': `${index * 90}ms` }}
            >
              <div className="feature-card-glow" aria-hidden="true" />
              <div className="feature-card-top">
                <div className={`feature-icon-wrap feature-icon--${card.tone}`}>
                  <Icon size={24} strokeWidth={2.1} />
                </div>
                <span className="feature-pill">{card.pill}</span>
              </div>

              <div className="feature-card-body">
                <span className="feature-card-eyebrow">{card.eyebrow}</span>
                <h3 className="feature-card-title">{card.title}</h3>
                <p className="feature-card-desc">{card.description}</p>

                <ul className="feature-card-list">
                  {card.highlights.map((item) => (
                    <li key={item}>
                      <span className="feature-check">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="feature-card-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm feature-cta"
                  onClick={() => onNavigate(card.target)}
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight size={15} className="feature-cta-arrow" />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigate(card.secondaryTarget)}
                >
                  {card.secondaryLabel}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
