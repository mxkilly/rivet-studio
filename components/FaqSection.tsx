import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  faqs: FaqItem[];
  contactLabel?: string;
  contactHref?: string;
  className?: string;
};

export function FaqSection({
  id = "faq",
  eyebrow,
  title,
  description,
  faqs,
  contactLabel = "Ask us directly",
  contactHref = "/contact",
  className = "",
}: FaqSectionProps) {
  return (
    <section className={`section ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
      <div className="container faq-layout">
        <div className="faq-layout__intro">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`} className="display-3">
            {title}
          </h2>
          <p>{description}</p>
          <Link href={contactHref} className="text-link">
            {contactLabel}
            <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
          </Link>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question} open={index === 0}>
              <summary>
                <span>{faq.question}</span>
                <span className="faq-item__icon" aria-hidden="true" />
              </summary>
              <div className="faq-item__answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
