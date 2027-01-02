import "@/styles/light/admin.css";
import "@/styles/dark/admin.css";

import { Info, Save } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { ADMIN_PATH, isAdminAuthenticated, isDeskPreview } from "@/lib/admin";
import { getContent, type AdminContent } from "@/lib/content";
import { services as serviceCatalog } from "@/lib/services";

import {
  loginAction,
  logoutAction,
  saveAvailabilityAction,
  saveBrandAction,
  saveContactChannelsAction,
  saveCopyAction,
  saveEmailAction,
  saveFactsAction,
  saveBuildSheetsAction,
  savePlansAction,
  saveServicePricesAction,
  saveSocialsAction,
} from "./actions";
import { DeskTabs, DeskTab } from "./DeskTabs";
import { ProjectManager } from "./ProjectManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio desk",
  robots: { index: false, follow: false },
};

type DeskPageProps = {
  searchParams: Promise<{ saved?: string; error?: string; locked?: string; retry?: string }>;
};

export default async function DeskPage({ searchParams }: DeskPageProps) {
  const params = await searchParams;

  // Vercel previews render the desk read-only; the JSON store cannot persist
  // writes there, so every control is disabled and the actions reject saves.
  if (isDeskPreview()) {
    const content = await getContent();
    return <DeskDashboard content={content} params={params} readOnly />;
  }

  // Once the site is marked live on Vercel, production hides the desk until a
  // durable store and production-grade authentication replace the JSON gate.
  if (process.env.VERCEL) notFound();

  if (!(await isAdminAuthenticated())) {
    return <DeskLogin loginError={params.error === "1"} locked={params.locked === "1"} />;
  }

  const content = await getContent();

  return (
    <DeskDashboard content={content} params={params} />
  );
}

/* ---------- Login --------------------------------------------------------- */

function DeskLogin({ loginError, locked }: { loginError: boolean; locked: boolean }) {
  return (
    <main className="desk desk-login" id="main-content">
      <div className="desk-login__card">
        <p className="desk__kicker">
          <span aria-hidden="true">🔒</span> Private studio area
        </p>
        <h1 className="desk-login__title">Studio desk</h1>
        <p className="desk__note">
          Sign in to edit prices, studio facts, availability, contact details, and works. This path
          is not linked from anywhere public.
        </p>

        {locked ? (
          <p className="desk__banner desk__banner--error" role="alert">
            Too many failed attempts. Please try again later.
          </p>
        ) : null}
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
    </main>
  );
}

/* ---------- Dashboard ----------------------------------------------------- */

function DeskDashboard({
  content,
  params,
  readOnly = false,
}: {
  content: AdminContent;
  params: { saved?: string; error?: string; locked?: string; retry?: string; readonly?: string };
  readOnly?: boolean;
}) {
  const saved = params.saved === "1";
  const saveError = params.saved === "error";

  return (
    <main className="desk">
      <header className="desk__head">
        <div>
          <p className="desk__kicker">
            <span aria-hidden="true">⚙️</span> Rivet Studio · {readOnly ? "preview" : "private"}
          </p>
          <h1 className="desk__title">Studio desk</h1>
          <p className="desk__note">
            {readOnly
              ? "Read-only preview of the studio desk on Vercel. Every tab and field renders from the current content store; editing is disabled until durable storage and production authentication are connected."
              : "Edits save to the content store and appear on the live site on the next request. Empty fields keep their current value. Each tab is its own form — save the tab you're on."}
          </p>
        </div>
        <div className="desk__head-actions">
          <Link href="/" className="btn btn-outline">
            View site
          </Link>
          {readOnly ? null : (
            <form action={logoutAction}>
              <button type="submit" className="btn btn-ghost">
                Sign out
              </button>
            </form>
          )}
        </div>
      </header>

      {readOnly ? (
        <p className="desk__banner desk__banner--preview" role="status">
          <Info size={14} aria-hidden="true" strokeWidth={2} /> Read-only preview — saves are
          disabled on Vercel. Sign in on localhost or self-host to edit; durable storage and
          production auth are required before editing can be enabled on Vercel.
        </p>
      ) : null}
      {saved ? (
        <p className="desk__banner" role="status">
          <Save size={14} aria-hidden="true" strokeWidth={2} /> Saved — the site picks this up on
          the next page load.
        </p>
      ) : null}
      {saveError ? (
        <p className="desk__banner desk__banner--error" role="alert">
          Save failed — the filesystem is read-only in this environment yet. The Neon Postgres
          adapter replaces this store in the next phase; locally, saves write to data/content.json.
        </p>
      ) : null}

      <DeskTabs defaultActive="overview" readOnly={readOnly}>
        {/* Brand */}
        <DeskTab key="overview" id="overview" label="Brand &amp; overview">
          <section className="desk__section" aria-labelledby="tab-brand">
            <h2 className="desk__section-title">Brand &amp; overview</h2>
            <p className="desk__section-meta">
              Studio identity. Tagline, founded year, and price range are also used in the site
              metadata and footer; those render from this store on the next build.
            </p>
            <form className="desk__form" action={saveBrandAction}>
              <div className="desk__grid">
                <label className="desk__field">
                  <span>Founder(s)</span>
                  <input
                    type="text"
                    name="brand-founder-name"
                    defaultValue={content.brand.founderName}
                  />
                </label>
                <label className="desk__field">
                  <span>Founded</span>
                  <input type="text" name="brand-founded-year" defaultValue={content.brand.foundedYear} />
                </label>
                <label className="desk__field">
                  <span>Price range</span>
                  <input type="text" name="brand-price-range" defaultValue={content.brand.priceRange} />
                </label>
                <label className="desk__field desk__field--wide">
                  <span>Tagline</span>
                  <input type="text" name="brand-tagline" defaultValue={content.brand.tagline} />
                </label>
                <label className="desk__field desk__field--wide">
                  <span>Description</span>
                  <textarea name="brand-description" rows={3} defaultValue={content.brand.description} />
                </label>
              </div>
              <div className="desk__actions">
                <button type="submit" className="btn btn-primary">
                  Save brand &amp; overview
                </button>
              </div>
            </form>
          </section>
        </DeskTab>

        {/* Contact channels */}
        <DeskTab key="contact" id="contact" label="Contact channels">
          <section className="desk__section" aria-labelledby="tab-contact">
            <h2 className="desk__section-title">Contact channels</h2>
            <p className="desk__section-meta">
              Emails, phone, WhatsApp, Telegram, and location shown on /contact and in the footer.
              Values with no href are displayed as plain text. The channel type is fixed.
            </p>
            <form className="desk__form" action={saveContactChannelsAction}>
              <div className="desk__grid">
                {content.contactChannels.map((channel, index) => (
                  <div key={index} className="desk__pair">
                    <label className="desk__field desk__field--narrow">
                      <span>Type</span>
                      <input type="text" value={channel.type} readOnly />
                    </label>
                    <label className="desk__field desk__field--narrow">
                      <span>Label</span>
                      <input type="text" name={`channels-${index}-label`} defaultValue={channel.label} />
                    </label>
                    <label className="desk__field desk__field--wide">
                      <span>Value</span>
                      <input type="text" name={`channels-${index}-value`} defaultValue={channel.value} />
                    </label>
                    <label className="desk__field desk__field--wide">
                      <span>Link (mailto:, tel:, https://)</span>
                      <input type="text" name={`channels-${index}-href`} defaultValue={channel.href ?? ""} />
                    </label>
                  </div>
                ))}
              </div>
              <div className="desk__actions">
                <button type="submit" className="btn btn-primary">
                  Save contact channels
                </button>
              </div>
            </form>
          </section>
        </DeskTab>

        {/* Socials */}
        <DeskTab key="socials" id="socials" label="Socials">
          <section className="desk__section" aria-labelledby="tab-socials">
            <h2 className="desk__section-title">Socials</h2>
            <p className="desk__section-meta">
              Social profile links used in the footer.
            </p>
            <form className="desk__form" action={saveSocialsAction}>
              <div className="desk__grid">
                {content.socials.map((social, index) => (
                  <div key={index} className="desk__pair">
                    <label className="desk__field desk__field--narrow">
                      <span>Platform</span>
                      <input type="text" name={`socials-${index}-platform`} defaultValue={social.platform} />
                    </label>
                    <label className="desk__field desk__field--narrow">
                      <span>Handle</span>
                      <input type="text" name={`socials-${index}-handle`} defaultValue={social.handle} />
                    </label>
                    <label className="desk__field desk__field--wide">
                      <span>URL</span>
                      <input type="text" name={`socials-${index}-url`} defaultValue={social.url} />
                    </label>
                  </div>
                ))}
              </div>
              <div className="desk__actions">
                <button type="submit" className="btn btn-primary">
                  Save socials
                </button>
              </div>
            </form>
          </section>
        </DeskTab>

        {/* Studio facts */}
        <DeskTab key="facts" id="facts" label="Studio facts">
          <section className="desk__section" aria-labelledby="tab-facts">
            <h2 className="desk__section-title">Studio facts</h2>
            <p className="desk__section-meta">Homepage hero numbers</p>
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
        </DeskTab>

        {/* Availability */}
        <DeskTab key="availability" id="availability" label="Availability">
          <section className="desk__section" aria-labelledby="tab-availability">
            <h2 className="desk__section-title">Availability &amp; contact</h2>
            <p className="desk__section-meta">
              Header status bar, hero, footer, CTA bands, and the contact page reply line.
            </p>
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
        </DeskTab>

        {/* Site copy */}
        <DeskTab key="copy" id="copy" label="Site copy">
          <section className="desk__section" aria-labelledby="tab-copy">
            <h2 className="desk__section-title">Site copy</h2>
            <p className="desk__section-meta">Process page team headline</p>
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
        </DeskTab>

        {/* Plans */}
        <DeskTab key="plans" id="plans" label="Plans &amp; pricing">
          <section className="desk__section" aria-labelledby="tab-plans">
            <h2 className="desk__section-title">Plans &amp; pricing</h2>
            <p className="desk__section-meta">Homepage pricing rows + /pricing page</p>
            <form className="desk__form" action={savePlansAction}>
              {content.plans.map((plan) => (
                <fieldset className="desk__fieldset" key={plan.id}>
                  <legend className="desk__legend">
                    {plan.name}
                    <span className="desk__legend-meta">
                      Plan {plan.code} · {plan.highlight ? "featured" : "standard"}
                    </span>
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
        </DeskTab>

        {/* Service prices */}
        <DeskTab key="services" id="services" label="Service prices">
          <section className="desk__section" aria-labelledby="tab-service-prices">
            <h2 className="desk__section-title">Service investment floors</h2>
            <p className="desk__section-meta">
              &ldquo;Investment from&rdquo; figures in the service accordion.
            </p>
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
        </DeskTab>

        {/* Build sheets */}
        <DeskTab key="buildsheets" id="buildsheets" label="Build sheet">
          <section className="desk__section" aria-labelledby="tab-build-sheets">
            <h2 className="desk__section-title">Build sheet estimator</h2>
            <p className="desk__section-meta">Homepage estimator price ranges and notes</p>
            <form className="desk__form" action={saveBuildSheetsAction}>
              {content.buildSheets.map((sheet, index) => {
                return (
                  <fieldset className="desk__fieldset" key={sheet.id}>
                    <legend className="desk__legend">
                      {sheet.id}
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
        </DeskTab>

        {/* Professional email */}
        <DeskTab key="email" id="email" label="Professional email">
          <section className="desk__section" aria-labelledby="tab-email">
            <h2 className="desk__section-title">Professional email</h2>
            <p className="desk__section-meta">Homepage advantage section</p>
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
        </DeskTab>

        {/* Works */}
        <DeskTab key="works" id="works" label="Works">
          <ProjectManager initialProjects={content.projects} />
        </DeskTab>
      </DeskTabs>

      <p className="desk__footnote">
        Path: {ADMIN_PATH} · {readOnly ? "Vercel read-only preview" : "Phase 1 storage: data/content.json"} ·
        Production auth (Auth.js / Clerk) and Neon Postgres land in the next phases.
      </p>
    </main>
  );
}
