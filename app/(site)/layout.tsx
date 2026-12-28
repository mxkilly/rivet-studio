import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getContent } from "@/lib/content";
import { organizationSchema } from "@/lib/schema";

// Route-group layout for the public marketing site. It owns the shared
// chrome (status bar, header, footer, back-to-top, org schema) so the admin
// route group can render without any of it.
export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getContent();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader
        availability={content.availability.booking}
        slots={content.availability.slots}
        location={content.availability.location}
        responseTime={content.availability.responseTime}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
      <JsonLd data={organizationSchema} />
    </>
  );
}