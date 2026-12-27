import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/content";

type CtaBandProps = {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export async function CtaBand({
  eyebrow = "Next step",
  title = (
    <>
      Have something that needs to hold
      <span className="dot-mark" aria-hidden="true" />
    </>
  ),
  description = "Tell us what you're building and where it's stuck. You'll get a straight answer on scope, timing, and budget within one business day.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
  secondaryLabel = "Explore services",
  secondaryHref = "/services",
}: CtaBandProps) {
  const content = await getContent();

  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="container cta-band__grid">
        <div>
          <p className="eyebrow cta-band__eyebrow">{eyebrow}</p>
          <h2 id="cta-band-title" className="cta-band__title">
            {title}
          </h2>
        </div>
        <div className="cta-band__aside">
          <p>{description}</p>
          <div className="cta-band__actions">
            <Link href={primaryHref} className="btn btn-primary btn-lg">
              {primaryLabel}
              <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
            </Link>
            <Link href={secondaryHref} className="btn btn-outline btn-lg">
              {secondaryLabel}
              <ArrowDown className="icon-down" aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>
          <div className="cta-band__meta">
            <span>
              <span className="live-dot" aria-hidden="true" />
              {content.availability.booking} · {content.availability.slots}
            </span>
            <span>Replies {content.availability.responseTime}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
