import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  CircleHelp,
  RotateCcw,
  XCircle,
} from 'lucide-react';

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Which of the following is NOT one of the six major consumer rights recognised under the Consumer Protection Act, 2019?',
    options: [
      'Right to Safety',
      'Right to be Informed',
      'Right to Unlimited Free Replacements',
      'Right to Consumer Education',
    ],
    correct: 2,
    explanation:
      'The six rights are Safety, be Informed, Choose, be Heard, Seek Redressal, and Consumer Education. Free replacement is a remedy, not a standalone statutory right.',
  },
  {
    id: 'q2',
    question: 'A retailer charges ₹1,250 for a packaged product whose printed MRP is ₹999 inclusive of taxes. What does the law say?',
    options: [
      'Charging above printed MRP is permitted if the store adds packaging',
      'Charging above the printed MRP for packaged goods is overcharging and unlawful',
      'It is legal only for online sellers',
      'MRP is only a suggestion and has no legal effect',
    ],
    correct: 1,
    explanation:
      'For packaged goods, retailers cannot charge above the printed MRP inclusive of taxes. Preserve the MRP label, bill, and checkout screenshot, then complain to the seller and escalate to NCH 1915.',
  },
  {
    id: 'q3',
    question: 'What is the toll-free number of the National Consumer Helpline (NCH) for pre-litigation grievance registration?',
    options: ['100', '1915', '181', '1098'],
    correct: 1,
    explanation:
      '1915 (also 1800-11-4000) is the National Consumer Helpline for registering grievances and pre-litigation mediation. WhatsApp support is available at +91 8800001915.',
  },
  {
    id: 'q4',
    question: 'Why is a written GST invoice important after a purchase?',
    options: [
      'It is only needed for income tax filing by businesses',
      'It serves as proof of purchase, price, seller identity, and tax paid for warranty and dispute claims',
      'It replaces the product warranty automatically',
      'It is optional if you paid by UPI',
    ],
    correct: 1,
    explanation:
      'A written tax invoice is key evidence of consideration paid, seller details, and terms, and it strengthens warranty, return, and Consumer Commission claims.',
  },
  {
    id: 'q5',
    question: 'Two packs of the same oil are priced at ₹180 for 1 kg and ₹340 for 2 kg. Which comparison best reflects the Right to be Informed and smart buying?',
    options: [
      'The ₹180 pack is cheaper because its sticker price is lower',
      'The ₹340 pack is better value at ₹170 per kg versus ₹180 per kg',
      'Both are identical because MRP is the same',
      'Unit price is irrelevant when a discount is advertised',
    ],
    correct: 1,
    explanation:
      'Effective unit price (₹ per kg, ₹ per litre, or ₹ per piece) reveals the true landed cost. The 2 kg pack costs ₹170/kg, so it is cheaper per unit.',
  },
  {
    id: 'q6',
    question: 'Which official portal is used for online filing and tracking of consumer complaints before District, State, and National Commissions?',
    options: ['e-Jagriti', 'Electronics Niketan', 'DigiLocker', 'TRAI Portal'],
    correct: 0,
    explanation:
      'e-Jagriti.gov.in integrates the earlier e-Daakhil workflow and lets consumers file and track complaints before the Consumer Commissions online.',
  },
  {
    id: 'q7',
    question: 'Under the Consumer Protection Act, 2019, what is the role of the Central Consumer Protection Authority (CCPA)?',
    options: [
      'It sells certified products to consumers',
      'It regulates unfair trade practices and misleading advertisements, and can order recalls and penalties',
      'It sets MRP for every private product',
      'It handles only banking disputes',
    ],
    correct: 1,
    explanation:
      'The CCPA is the central regulatory authority that investigates unfair trade practices and misleading ads, protects consumer safety, and can order recalls and impose penalties.',
  },
  {
    id: 'q8',
    question: 'A marketplace adds a "convenience fee" only at the final checkout step without disclosing it earlier. Which right or practice does this relate to?',
    options: [
      'Right to Choose, and potentially an unfair trade practice / hidden charge',
      'Right to Consumer Education only',
      'A lawful seasonal surcharge with no consumer recourse',
      'A mandatory government tax',
    ],
    correct: 0,
    explanation:
      'Hidden checkout fees distort true landed cost and limit informed choice. Compare landed cost, save dated screenshots, demand a refund, and escalate to the platform Grievance Officer or NCH.',
  },
];

export default function ConsumerRightsQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[currentIndex];
  const answered = selected !== null;
  const score = answers.filter((entry) => entry.selected === entry.correct).length;
  const percent = Math.round((score / QUIZ_QUESTIONS.length) * 100);

  const handleSelect = (optionIndex) => {
    if (answered) return;
    setSelected(optionIndex);
    setAnswers((prev) => [
      ...prev,
      { id: current.id, question: current.question, selected: optionIndex, correct: current.correct },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <section className="card stack-md" aria-label="Consumer rights quiz results">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div className="stat-icon">
            <Award size={22} />
          </div>
          <div>
            <h2 className="section-heading" style={{ marginBottom: 2 }}>
              Quiz Complete: {score} / {QUIZ_QUESTIONS.length} ({percent}%)
            </h2>
            <p className="card-muted" style={{ marginBottom: 0 }}>
              {percent >= 80
                ? 'Excellent — you have a strong grasp of Indian consumer protection.'
                : percent >= 50
                  ? 'Good start — review the explanations below to strengthen your awareness.'
                  : 'Keep learning — the explanations below cover the key rights and redressal routes.'}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ marginLeft: 'auto' }}
            onClick={handleRestart}
          >
            <RotateCcw size={14} />
            <span>Retry Quiz</span>
          </button>
        </div>

        <div className="score-block">
          <div className="score-header">
            <span>Your Score</span>
            <span>{percent}%</span>
          </div>
          <div className="score-track">
            <div className="score-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="stack-md">
          {QUIZ_QUESTIONS.map((item, index) => {
            const attempt = answers.find((entry) => entry.id === item.id);
            const isCorrect = attempt?.selected === item.correct;
            return (
              <div key={item.id} className="quiz-review-item">
                <div className="quiz-review-head">
                  {isCorrect ? (
                    <CheckCircle2 size={18} color="var(--success)" />
                  ) : (
                    <XCircle size={18} color="var(--danger)" />
                  )}
                  <strong>
                    Q{index + 1}. {item.question}
                  </strong>
                </div>
                <div className="card-muted" style={{ fontSize: '0.84rem' }}>
                  <span style={{ color: 'var(--success)', fontWeight: 600 }}>
                    Correct answer: {item.options[item.correct]}
                  </span>
                  {!isCorrect && attempt && (
                    <span style={{ display: 'block', color: 'var(--danger)' }}>
                      Your answer: {item.options[attempt.selected]}
                    </span>
                  )}
                </div>
                <p className="card-muted" style={{ marginBottom: 0, fontSize: '0.83rem' }}>
                  {item.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className="card stack-md" aria-label="Interactive consumer rights quiz">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <CircleHelp size={12} />
            <span>Test Your Awareness</span>
          </span>
          <h2 className="section-heading" style={{ marginBottom: 4 }}>
            Interactive Consumer Rights Quiz
          </h2>
          <p className="card-muted" style={{ marginBottom: 0 }}>
            Multiple-choice questions with instant answers, explanations, and a final score.
          </p>
        </div>
        <span className="badge badge-primary">
          Question {currentIndex + 1} / {QUIZ_QUESTIONS.length} · Score {score}
        </span>
      </div>

      <div className="score-block">
        <div className="score-header">
          <span>Progress</span>
          <span>{Math.round(((currentIndex + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100)}%</span>
        </div>
        <div className="score-track">
          <div
            className="score-fill"
            style={{
              width: `${((currentIndex + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <h3 className="card-title" style={{ fontSize: '1.02rem' }}>
        {current.question}
      </h3>

      <div className="stack-sm">
        {current.options.map((option, index) => {
          const isSelected = selected === index;
          const isCorrect = index === current.correct;
          let stateClass = '';
          if (answered && isCorrect) stateClass = 'is-correct';
          else if (answered && isSelected && !isCorrect) stateClass = 'is-wrong';
          return (
            <button
              key={option}
              type="button"
              className={`quiz-option ${stateClass}`}
              disabled={answered}
              onClick={() => handleSelect(index)}
            >
              <span className="quiz-option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
              {answered && isCorrect && <CheckCircle2 size={18} color="var(--success)" />}
              {answered && isSelected && !isCorrect && (
                <XCircle size={18} color="var(--danger)" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`alert ${selected === current.correct ? 'alert-info' : 'alert-warning'}`}
          role="status"
        >
          {selected === current.correct ? (
            <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          ) : (
            <XCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          )}
          <span>
            <strong>
              {selected === current.correct ? 'Correct!' : 'Not quite.'} Correct answer:{' '}
              {current.options[current.correct]}
            </strong>{' '}
            {current.explanation}
          </span>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          disabled={!answered}
          onClick={handleNext}
        >
          {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'View Results'}
        </button>
      </div>
    </section>
  );
}
