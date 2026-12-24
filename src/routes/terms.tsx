import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions — Dofinta" },
      {
        name: "description",
        content: "Terms and Conditions governing use of the Dofinta website.",
      },
      { property: "og:title", content: "Terms and Conditions — Dofinta" },
      {
        property: "og:description",
        content: "Terms and Conditions governing use of the Dofinta website.",
      },
      { property: "og:url", content: "https://dofinta.net/terms" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Terms and Conditions — Dofinta" },
      {
        name: "twitter:description",
        content: "Terms and Conditions governing use of the Dofinta website.",
      },
    ],
    links: [{ rel: "canonical", href: "https://dofinta.net/terms" }],
  }),
  component: TermsAndConditions,
});

function TermsAndConditions() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-5 pb-24 pt-32 lg:px-8">
        <header className="mb-12">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase text-primary-glow sm:text-5xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">Last updated: December 10, 2026</p>
        </header>

        <article className="space-y-8 text-sm leading-relaxed text-foreground/90">
          <p>Please read these terms and conditions carefully before using Our Service.</p>

          <section className="space-y-5">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Interpretation and Definitions
            </h2>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Interpretation</h3>
              <p>
                The words whose initial letters are capitalized have meanings defined under the
                following conditions. The following definitions shall have the same meaning
                regardless of whether they appear in singular or in plural.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Definitions</h3>
              <p>For the purposes of these Terms and Conditions:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Affiliate</strong> means an entity that controls, is controlled by, or is
                  under common control with a party.
                </li>
                <li>
                  <strong>Company</strong> (referred to as “the Company”, “We”, “Us” or “Our”)
                  refers to Dofinta PVT LTD, No 110, High Level Rd, Nugegoda, Sri Lanka, and Dofinta
                  LLC, 822 E. 20th St, Los Angeles, CA 90011, United States.
                </li>
                <li>
                  <strong>Device</strong> means any device that can access the Service.
                </li>
                <li>
                  <strong>Service</strong> refers to the Website.
                </li>
                <li>
                  <strong>Terms and Conditions</strong> means these Terms and Conditions.
                </li>
                <li>
                  <strong>Website</strong> refers to Dofinta, accessible from https://dofinta.net/.
                </li>
                <li>
                  <strong>You</strong> means the individual accessing or using the Service.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Acknowledgment
            </h2>
            <p>
              These are the Terms and Conditions governing the use of this Service and the agreement
              between You and the Company. By accessing or using the Service You agree to be bound
              by these Terms and Conditions.
            </p>
            <p>
              You represent that you are over the age of 18. Your access to and use of the Service
              is also subject to Our Privacy Policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Links to Other Websites
            </h2>
            <p>
              Our Service may contain links to third-party websites or services that are not owned
              or controlled by the Company. We assume no responsibility for their content or
              practices.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Termination
            </h2>
            <p>
              We may terminate or suspend Your access immediately, without prior notice or
              liability, for any reason whatsoever if You breach these Terms and Conditions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, the Company shall not be liable for
              any special, incidental, indirect, or consequential damages arising out of or related
              to Your use of the Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              “AS IS” and “AS AVAILABLE” Disclaimer
            </h2>
            <p>
              The Service is provided to You “AS IS” and “AS AVAILABLE” without warranty of any
              kind.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Governing Law
            </h2>
            <p>
              The laws of Sri Lanka and the United States, as applicable, shall govern these Terms
              and Your use of the Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Changes to These Terms and Conditions
            </h2>
            <p>
              We reserve the right to modify or replace these Terms at any time. Continued use of
              the Service constitutes acceptance of any changes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Contact Us
            </h2>
            <p>If you have any questions about these Terms and Conditions, you can contact us:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>By email: into@dofinta.net</li>
              <li>By phone (SL): +94707013452</li>
              <li>By phone (USA): +1-213-555-0198</li>
              <li>By mail (SL): Dofinta PVT LTD, No 110, High Level Rd, Nugegoda, Sri Lanka</li>
              <li>
                By mail (USA): Dofinta LLC, 822 E. 20th St, Los Angeles, CA 90011, United States
              </li>
              <li>Website: https://dofinta.net/</li>
            </ul>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
