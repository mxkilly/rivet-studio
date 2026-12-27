import "../../styles/light/admin.css";
import "../../styles/dark/admin.css";

import type { Metadata } from "next";
import Link from "next/link";
import { Lock, LogOut } from "lucide-react";

import { ADMIN_PATH, isAdminAuthenticated } from "@/lib/admin";
import { buildSheets as sheetCatalog } from "@/lib/build-sheets";
import { getContent, type AdminContent } from "@/lib/content";
import { services as serviceCatalog } from "@/lib/services";

import {
  loginAction,
  logoutAction,
  saveAvailabilityAction,
  saveBuildSheetsAction,
  saveCopyAction,
  saveEmailAction,
  saveFactsAction,
  savePlansAction,
  saveServicePricesAction,
} from "./actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio desk",
  robots: { index: false, follow: false },
};

type DeskPageProps = {
  searchParams: Promise<{ saved?: string; error?: string }>;
};

export default async function DeskPage({ searchParams }: DeskPageProps) {
  const params = await searchParams;

  if (!(await isAdminAuthenticated())) {
    return <DeskLogin loginError={params.error === "1"} />;
  }

  const content = await getContent();

  return (
    <DeskDashboard
      content={content}
      saved={params.saved === "1"}
      saveError={params.saved === "error"}
    />
  );
}

/* ---------- Login --------------------------------------------------------- */

function DeskLogin({ loginError }: { loginError: boolean }) {
  return (
    <div className="desk desk-login" id="main-content">
      <div className="desk-login__card">
        <p className="desk__kicker">
          <Lock size={14} aria-hidden="true" strokeWidth={2} />
          Private studio area
        </p>
        <h1 className="desk-login__title">Studio desk</h1>
        <p className="desk__note">
          Sign in to edit prices, studio facts, availability, and site copy. This path is not
          linked from anywhere public.
        </p>

        {loginError ? (
          <p className="desk__banner desk__banner--error" role="alert">
            That password didn&apos;t match. Try again.
          </p>
        ) : null}

        <form className="desk-login__form" action={loginAction}>
          <label className="desk__field">
            <span>Password</span>
            <input type="password" name="password" autoComplete="current-password" required />
          </label>
          <button type="submit" className="btn btn-primary btn-block">
            Sign in
          </button>
        </form>

        <Link href="/" className="desk-login__back">
          ← Back to the site
        </Link>
      </div>
    </div>
  );
}

/* ---------- Dashboard ----------------------------------------------------- */

function DeskDashboard({
  content,
  saved,
  saveError,
}: {
  content: AdminContent;
  saved: boolean;
  saveError: boolean;
}) {
  return (
    <div className="desk">
      <header className="desk__head">
        <div>
          <p className="desk__kicker">Rivet Studio · private</p>
          <h1 className="desk__title">Studio desk</h1>
          <p className="desk__note">
            Edits save to the content store and appear on the live site on the next request.
            Empty fields keep their current value.
          </p>
        </div>
        <div className="desk__head-actions">
          <Link href="/" className="btn btn-outline">
            View site
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="btn btn-ghost">
              <LogOut size={15} aria-hidden="true" strokeWidth={2} />
              Sign out
            </button>
          </form>
        </div>
      </header>

      {saved ? (
        <p className="desk__banner" role="status">
          Saved — the site picks this up on the next page load.
        </p>
      ) : null}
      {saveError ? (
        <p className="desk__banner desk__banner--error" role="alert">
          Save failed — the filesystem is read-only in this environment yet. The Neon Postgres
          adapter replaces this store in the next phase; locally, saves write to
          data/content.json.
        </p>
      ) : null}

      {/* Studio facts */}
      <section className="desk__section" aria-labelledby="desk-facts">
        <h2 id="desk-facts" className="desk__section-title">
          Studio facts
          <span className="desk__section-meta">Homepage hero numbers</span>
        </h2>
        <form className="desk__form" action={saveFactsAction}>
          <div className="desk__grid">
            {content.studioFacts.map((fact, index) => (
              <div className="desk__pair" key={index}>
                <label className="desk__field desk__field--narrow">
                  <span>Value</span>
                  <input type="text" name={`facts-${index}-value`} defaultValue={fact.value} />
                </label>
                <label className="desk__field">
                  <span>Label</span>
                  <input type="text" name={`facts-${index}-label`} defaultValue={fact.label} />
                </label>
              </div>
            ))}
          </div>
          <div className="desk__actions">
            <button type="submit" className="btn btn-primary">
              Save facts
            </button>
          </div>
        </form>
      </section>

      {/* Availability */}
      <section className="desk__section" aria-labelledby="desk-availability">
        <h2 id="desk-availability" className="desk__section-title">
          Availability &amp; contact
          <span className="desk__section-meta">Header status bar, hero, footer, CTA bands, contact</span>
        </h2>
        <form className="desk__form" action={saveAvailabilityAction}>
          <div className="desk__grid">
            <label className="desk__field">
              <span>Booking line</span>
              <input type="text" name="booking" defaultValue={content.availability.booking} />
            </label>
            <label className="desk__field">
              <span>Slots</span>
              <input type="text" name="slots" defaultValue={content.availability.slots} />
            </label>
            <label className="desk__field">
              <span>Location</span>
              <input type="text" name="location" defaultValue={content.availability.location} />
            </label>
            <label className="desk__field">
              <span>Response time</span>
              <input type="text" name="response-time" defaultValue={content.availability.responseTime} />
            </label>
          </div>
          <div className="desk__actions">
            <button type="submit" className="btn btn-primary">
              Save availability
            </button>
          </div>
        </form>
      </section>

      {/* Site copy */}
      <section className="desk__section" aria-labelledby="desk-copy">
        <h2 id="desk-copy" className="desk__section-title">
          Site copy
          <span className="desk__section-meta">Process page team headline</span>
        </h2>
        <form className="desk__form" action={saveCopyAction}>
          <label className="desk__field">
            <span>Senior line</span>
            <input type="text" name="senior-line" defaultValue={content.copy.seniorLine} />
          </label>
          <div className="desk__actions">
            <button type="submit" className="btn btn-primary">
              Save copy
            </button>
          </div>
        </form>
      </section>

      {/* Plans */}
      <section className="desk__section" aria-labelledby="desk-plans">
        <h2 id="desk-plans" className="desk__section-title">
          Plans &amp; pricing
          <span className="desk__section-meta">Homepage pricing rows + /pricing page</span>
        </h2>
        <form className="desk__form" action={savePlansAction}>
          {content.plans.map((plan) => (
            <fieldset className="desk__fieldset" key={plan.id}>
              <legend className="desk__legend">
                {plan.name} <span className="desk__legend-meta">Plan {plan.code} · {plan.highlight ? "featured" : "standard"}</span>
              </legend>
              <div className="desk__grid">
                <label className="desk__field desk__field--narrow">
                  <span>Name</span>
                  <input type="text" name={`${plan.id}-name`} defaultValue={plan.name} />
                </label>
                <label className="desk__field desk__field--narrow">
                  <span>Price</span>
                  <input type="text" name={`${plan.id}-price`} defaultValue={plan.price} />
                </label>
                <label className="desk__field desk__field--narrow">
                  <span>Unit</span>
                  <input type="text" name={`${plan.id}-unit`} defaultValue={plan.unit} />
                </label>
                <label className="desk__field">
                  <span>Button label</span>
                  <input type="text" name={`${plan.id}-cta`} defaultValue={plan.ctaLabel} />
                </label>
                <label className="desk__field desk__field--wide">
                  <span>Description</span>
                  <textarea name={`${plan.id}-description`} rows={2} defaultValue={plan.description} />
                </label>
                <label className="desk__field desk__field--wide">
                  <span>Best for</span>
                  <textarea name={`${plan.id}-best-for`} rows={2} defaultValue={plan.bestFor} />
                </label>
                <label className="desk__field desk__field--wide">
                  <span>Features (one per line)</span>
                  <textarea name={`${plan.id}-features`} rows={5} defaultValue={plan.features.join("\n")} />
                </label>
              </div>
            </fieldset>
          ))}
          <div className="desk__actions">
            <button type="submit" className="btn btn-primary">
              Save plans
            </button>
          </div>
        </form>
      </section>

      {/* Professional email */}
      <section className="desk__section" aria-labelledby="desk-email">
        <h2 id="desk-email" className="desk__section-title">
          Professional email
          <span className="desk__section-meta">Homepage advantage section</span>
        </h2>
        <form className="desk__form" action={saveEmailAction}>
          <div className="desk__grid">
            <label className="desk__field">
              <span>Card tag</span>
              <input type="text" name="email-tag" defaultValue={content.email.includedTag} />
            </label>
            <label className="desk__field desk__field--wide">
              <span>Card text</span>
              <textarea name="email-text" rows={3} defaultValue={content.email.cardText} />
            </label>
          </div>
          <div className="desk__actions">
            <button type="submit" className="btn btn-primary">
              Save email settings
            </button>
          </div>
        </form>
      </section>

      {/* Service investment floors */}
      <section className="desk__section" aria-labelledby="desk-service-prices">
        <h2 id="desk-service-prices" className="desk__section-title">
          Service investment floors
          <span className="desk__section-meta">&ldquo;Investment from&rdquo; figures in the service accordion</span>
        </h2>
        <form className="desk__form" action={saveServicePricesAction}>
          <div className="desk__grid">
            {content.servicePrices.map((item, index) => {
              const service = serviceCatalog.find((entry) => entry.slug === item.slug);
              return (
                <label className="desk__field desk__field--narrow" key={item.slug}>
                  <span>{service?.name ?? item.slug}</span>
                  <input type="text" name={`service-${index}-price`} defaultValue={item.priceFrom} />
                </label>
              );
            })}
          </div>
          <div className="desk__actions">
            <button type="submit" className="btn btn-primary">
              Save service prices
            </button>
          </div>
        </form>
      </section>

      {/* Build sheet estimator */}
      <section className="desk__section" aria-labelledby="desk-build-sheets">
        <h2 id="desk-build-sheets" className="desk__section-title">
          Build sheet estimator
          <span className="desk__section-meta">Homepage estimator price ranges and notes</span>
        </h2>
        <form className="desk__form" action={saveBuildSheetsAction}>
          {content.buildSheets.map((sheet, index) => {
            const catalog = sheetCatalog.find((entry) => entry.id === sheet.id);
            return (
              <fieldset className="desk__fieldset" key={sheet.id}>
                <legend className="desk__legend">
                  {catalog?.label ?? sheet.id}
                  <span className="desk__legend-meta">Estimator tab</span>
                </legend>
                <div className="desk__grid">
                  <label className="desk__field desk__field--narrow">
                    <span>Price range</span>
                    <input type="text" name={`sheet-${index}-price`} defaultValue={sheet.price} />
                  </label>
                  <label className="desk__field desk__field--wide">
                    <span>Note</span>
                    <textarea name={`sheet-${index}-note`} rows={2} defaultValue={sheet.note} />
                  </label>
                </div>
              </fieldset>
            );
          })}
          <div className="desk__actions">
            <button type="submit" className="btn btn-primary">
              Save estimator
            </button>
          </div>
        </form>
      </section>

      <p className="desk__footnote">
        Path: {ADMIN_PATH} · Phase 1 storage: data/content.json · Production auth (Auth.js /
        Clerk) and Neon Postgres land in the next phases.
      </p>
    </div>
  );
}