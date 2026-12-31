import { useState } from 'react';
import {
  AlertTriangle,
  Ban,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Gavel,
  Globe,
  Handshake,
  IndianRupee,
  Info,
  Landmark,
  ListChecks,
  MessageSquare,
  PackageX,
  PhoneCall,
  ReceiptText,
  Scale,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  CPA_OVERVIEW,
  CONSUMER_RESPONSIBILITIES,
  JURISDICTION_TIERS,
  OFFICIAL_PORTALS,
  PRE_PURCHASE_CHECKLIST,
  PROTECTION_MECHANISMS,
  RED_FLAGS,
  REDRESSAL_STEPS,
  STATUTORY_RIGHTS,
  UNFAIR_PRACTICE_GUIDE,
} from '../data/consumerRights.js';
import { CompareBuyLogo } from './CompareBuyLogo.jsx';
import ComplaintDraftGenerator from './ComplaintDraftGenerator.jsx';
import ConsumerRightsQuiz from './ConsumerRightsQuiz.jsx';

const RIGHT_ICONS = {
  ShieldCheck,
  Info,
  ListChecks,
  MessageSquare,
  Gavel,
  BookOpen,
  ScrollText,
  Landmark,
  Scale,
  PhoneCall,
  Handshake,
  Globe,
  ShieldAlert,
  IndianRupee,
  PackageX,
  ReceiptText,
  Ban,
};

export default function RightsView({ checkedItems, onToggleCheck }) {
  const [openFlag, setOpenFlag] = useState(0);

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Indian Consumer Rights &amp; Legal Awareness</h1>
          <p className="page-subtitle">
            Structured educational guide based on the Consumer Protection Act, 2019 and the 2021
            Jurisdiction Rules.
          </p>
        </div>
        <span className="badge badge-primary" style={{ padding: '6px 12px', gap: 7 }}>
          <CompareBuyLogo size={20} />
          <span>CPA 2019</span>
        </span>
      </div>

      <div className="alert alert-warning">
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          <strong>Educational Disclaimer:</strong> CompareBuy provides general consumer rights
          awareness to help you document purchases and identify official redressal channels. It is
          not a substitute for professional legal advice.
        </span>
      </div>

      <section>
        <div style={{ marginBottom: 14 }}>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <ShieldCheck size={12} />
            <span>Consumer Protection Act, 2019</span>
          </span>
          <h2 className="section-heading" style={{ marginBottom: 4 }}>
            6 Major Indian Consumer Rights
          </h2>
          <p className="card-muted" style={{ marginBottom: 0 }}>
            Six statutory protections every Indian consumer should know before paying, with practical
            examples and action tips.
          </p>
        </div>
        <div className="rights-icon-grid">
          {STATUTORY_RIGHTS.map((right, index) => {
            const Icon = RIGHT_ICONS[right.icon] || ShieldCheck;
            return (
              <article
                key={right.id}
                className={`card right-card stack-sm tone-${right.tone || 'primary'}`}
              >
                <div className="right-card-top">
                  <div className="right-icon-badge">
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <span className="right-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="card-title">{right.title}</h3>
                <p className="card-muted" style={{ flex: 1 }}>
                  {right.summary}
                </p>
                <div className="right-example">
                  <strong>In practice:</strong> {right.example}
                </div>
                <div className="right-tip">
                  <strong>Action tip:</strong> {right.tip}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <div style={{ marginBottom: 14 }}>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <ScrollText size={12} />
            <span>The Statute Explained</span>
          </span>
          <h2 className="section-heading" style={{ marginBottom: 4 }}>
            Understanding the Consumer Protection Act, 2019
          </h2>
          <p className="card-muted" style={{ marginBottom: 0 }}>
            How the law protects buyers of goods and services and what remedies it makes available.
          </p>
        </div>
        <div className="rights-icon-grid">
          {CPA_OVERVIEW.map((item, index) => {
            const Icon = RIGHT_ICONS[item.icon] || ShieldCheck;
            return (
              <article
                key={item.title}
                className={`card right-card stack-sm tone-${item.tone || 'primary'}`}
              >
                <div className="right-card-top">
                  <div className="right-icon-badge">
                    <Icon size={22} />
                  </div>
                  <span className="right-number">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-muted" style={{ flex: 1 }}>
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="card stack-md">
        <div>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <BookOpen size={12} />
            <span>Buyer Checklist</span>
          </span>
          <h2 className="section-heading" style={{ marginBottom: 4 }}>
            Consumer Responsibilities
          </h2>
          <p className="card-muted" style={{ marginBottom: 0 }}>
            Rights work best when paired with careful, documented, and lawful buying habits.
          </p>
        </div>
        <div className="two-col">
          {CONSUMER_RESPONSIBILITIES.map((item, index) => (
            <div key={item} className="responsibility-item">
              <span className="responsibility-num">{String(index + 1).padStart(2, '0')}</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div style={{ marginBottom: 14 }}>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <Landmark size={12} />
            <span>Institutional Support</span>
          </span>
          <h2 className="section-heading" style={{ marginBottom: 4 }}>
            Important Consumer Protection Mechanisms
          </h2>
          <p className="card-muted" style={{ marginBottom: 0 }}>
            Official bodies and channels available to prevent, resolve, and escalate consumer
            disputes.
          </p>
        </div>
        <div className="rights-icon-grid">
          {PROTECTION_MECHANISMS.map((item) => {
            const Icon = RIGHT_ICONS[item.icon] || ShieldCheck;
            return (
              <article
                key={item.title}
                className={`card right-card stack-sm tone-${item.tone || 'primary'}`}
              >
                <div className="right-card-top">
                  <div className="right-icon-badge">
                    <Icon size={22} />
                  </div>
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-muted" style={{ flex: 1 }}>
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <div style={{ marginBottom: 14 }}>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <AlertTriangle size={12} />
            <span>Identify &amp; Act</span>
          </span>
          <h2 className="section-heading" style={{ marginBottom: 4 }}>
            Common Unfair Practices &amp; Lawful Next Steps
          </h2>
          <p className="card-muted" style={{ marginBottom: 0 }}>
            What overcharging, defective products, misleading ads, incorrect billing, and unfair
            trade practices look like—and the lawful action to take for each.
          </p>
        </div>
        <div className="rights-icon-grid">
          {UNFAIR_PRACTICE_GUIDE.map((item) => {
            const Icon = RIGHT_ICONS[item.icon] || AlertTriangle;
            return (
              <article
                key={item.title}
                className={`card right-card stack-sm tone-${item.tone || 'primary'}`}
              >
                <div className="right-card-top">
                  <div className="right-icon-badge">
                    <Icon size={22} />
                  </div>
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-muted">{item.whatItMeans}</p>
                <div className="right-example">
                  <strong>Watch for:</strong> {item.warningSign}
                </div>
                <div className="right-tip">
                  <strong>Lawful next step:</strong> {item.lawfulStep}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="section-heading">Lawful Next Steps for Dispute Resolution</h2>
        <div className="timeline">
          {REDRESSAL_STEPS.map((item) => (
            <div key={item.step} className="card timeline-step">
              <span className="step-num">STEP {item.step}</span>
              <h3 className="card-title" style={{ fontSize: '0.98rem' }}>
                {item.title}
              </h3>
              <p className="card-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Gavel size={19} color="var(--primary)" />
          <h2 className="card-title">
            Consumer Commission Pecuniary Jurisdiction (2021 Revised Rules)
          </h2>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Commission Tier</th>
                <th>Monetary Limit</th>
                <th>Basis</th>
                <th>How to File</th>
              </tr>
            </thead>
            <tbody>
              {JURISDICTION_TIERS.map((tier) => (
                <tr key={tier.tier}>
                  <td>
                    <strong>{tier.tier}</strong>
                  </td>
                  <td>
                    <span className="badge badge-primary">{tier.limit}</span>
                  </td>
                  <td>{tier.basis}</td>
                  <td>{tier.filing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="two-col">
        <div className="card stack-md">
          <div>
            <h2 className="card-title">Common Red Flags &amp; Unfair Practices</h2>
            <p className="card-muted">Tap any issue to learn what to watch out for.</p>
          </div>
          <div className="accordion">
            {RED_FLAGS.map((flag, index) => {
              const isOpen = openFlag === index;
              return (
                <div key={flag.title} className="accordion-item">
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => setOpenFlag(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{flag.title}</span>
                    {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {isOpen && <div className="accordion-body">{flag.detail}</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="card stack-md">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div>
              <h2 className="card-title">Pre-Purchase Evidence Checklist</h2>
              <p className="card-muted">Saved automatically on this device.</p>
            </div>
            <span className="badge badge-success">
              {checkedItems.length} / {PRE_PURCHASE_CHECKLIST.length}
            </span>
          </div>

          <div className="stack-sm">
            {PRE_PURCHASE_CHECKLIST.map((item, idx) => (
              <label key={item} className="checkbox-row">
                <input
                  type="checkbox"
                  checked={checkedItems.includes(idx)}
                  onChange={() => onToggleCheck(idx)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      <ComplaintDraftGenerator />

      <ConsumerRightsQuiz />

      <section>
        <h2 className="section-heading">Official Government Portals</h2>
        <div className="three-col">
          {OFFICIAL_PORTALS.map((portal) => (
            <div key={portal.name} className="card stack-sm">
              <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{portal.name}</div>
              <div className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>
                {portal.handle}
              </div>
              <p className="card-muted" style={{ flex: 1 }}>
                {portal.subtitle}
              </p>
              <a
                href={portal.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ alignSelf: 'flex-start', marginTop: 4 }}
              >
                <span>Visit Portal</span>
                <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
