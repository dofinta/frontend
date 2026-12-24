import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Dofinta" },
      {
        name: "description",
        content: "Privacy Policy describing how information is collected and used.",
      },
      { property: "og:title", content: "Privacy Policy — Dofinta" },
      {
        property: "og:description",
        content: "Privacy Policy describing how information is collected and used.",
      },
      { property: "og:url", content: "https://dofinta.net/privacy" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Privacy Policy — Dofinta" },
      {
        name: "twitter:description",
        content: "Privacy Policy describing how information is collected and used.",
      },
    ],
    links: [{ rel: "canonical", href: "https://dofinta.net/privacy" }],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-5 pb-24 pt-32 lg:px-8">
        <header className="mb-12">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase text-primary-glow sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">Last updated: December 10, 2026</p>
        </header>

        <article className="space-y-8 text-sm leading-relaxed text-foreground/90">
          <section className="space-y-4">
            <p>
              This Privacy Policy describes Our policies and procedures on the collection, use and
              disclosure of Your information when You use the Service and tells You about Your
              privacy rights and how the law protects You.
            </p>
            <p>
              We use Your Personal Data to provide and improve the Service. We collect, use, and
              disclose Your information as described in this Privacy Policy and, where required by
              applicable law, only where We have a valid legal basis to do so, including Your
              consent (where consent is required).
            </p>
          </section>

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
              <p>For the purposes of this Privacy Policy:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Account</strong> means a unique account created for You to access Our
                  Service or parts of Our Service.
                </li>
                <li>
                  <strong>Affiliate</strong> means an entity that controls, is controlled by, or is
                  under common control with a party, where “control” means ownership of 50% or more
                  of the shares, equity interest or other securities entitled to vote for election
                  of directors or other managing authority.
                </li>
                <li>
                  <strong>Company</strong> (referred to as either “the Company”, “We”, “Us” or “Our”
                  in this Privacy Policy) refers to Dofinta PVT LTD, No 110, High Level Rd,
                  Nugegoda, Sri Lanka, and Dofinta LLC, 822 E. 20th St, Los Angeles, CA 90011,
                  United States.
                </li>
                <li>
                  <strong>Cookies</strong> are small files that are placed on Your computer, mobile
                  device or any other device by a website, containing the details of Your browsing
                  history on that website, among its many uses.
                </li>
                <li>
                  <strong>Country/State</strong> refers to: Sri Lanka and United States as
                  applicable.
                </li>
                <li>
                  <strong>Device</strong> means any device that can access the Service, such as a
                  computer, a cell phone or a digital tablet.
                </li>
                <li>
                  <strong>Personal Data</strong> (or “Personal Information”) is any information that
                  relates to an identified or identifiable individual.
                </li>
                <li>
                  <strong>Service</strong> refers to the Website.
                </li>
                <li>
                  <strong>Service Provider</strong> means any natural or legal person who processes
                  the data on behalf of the Company.
                </li>
                <li>
                  <strong>Usage Data</strong> refers to data collected automatically, either
                  generated by the use of the Service or from the Service infrastructure itself.
                </li>
                <li>
                  <strong>Website</strong> refers to Dofinta, accessible from https://dofinta.net/.
                </li>
                <li>
                  <strong>You</strong> means the individual accessing or using the Service, or the
                  company, or other legal entity on behalf of which such individual is accessing or
                  using the Service, as applicable.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Collecting and Using Your Personal Information
            </h2>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Types of Data Collected</h3>
              <p>
                While using Our Service, We may ask You to provide Us with certain personally
                identifiable information that can be used to contact or identify You, including but
                not limited to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Phone number</li>
                <li>Address, State, Province, ZIP/Postal code, City</li>
              </ul>
              <p>Usage Data is collected automatically when using the Service.</p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Use of Your Personal Data
            </h2>
            <p>The Company may use Personal Data for the following purposes:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                To provide and maintain Our Service, including to monitor the usage of Our Service.
              </li>
              <li>To manage Your Account and requests.</li>
              <li>To contact You regarding updates or inquiries.</li>
              <li>To manage Your requests to Us.</li>
              <li>For business transfers where applicable.</li>
              <li>For other purposes such as data analysis and service improvement.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Retention of Your Personal Data
            </h2>
            <p>
              The Company will retain Your Personal Data only for as long as is necessary for the
              purposes set out in this Privacy Policy, to comply with legal obligations, resolve
              disputes, and enforce our agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Security of Your Personal Data
            </h2>
            <p>
              The security of Your Personal Data is important to Us, but remember that no method of
              transmission over the Internet, or method of electronic storage, is 100% secure. While
              We strive to use commercially reasonable means to protect Your Personal Data, We
              cannot guarantee its absolute security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Changes to This Privacy Policy
            </h2>
            <p>
              We may update Our Privacy Policy from time to time. We will notify You of any changes
              by posting the new Privacy Policy on this page and updating the “Last updated” date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-primary-glow">
              Contact Us
            </h2>
            <p>If You have any questions about this Privacy Policy, You can contact Us:</p>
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
