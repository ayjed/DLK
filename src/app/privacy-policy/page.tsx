import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy | DLK Clothing Signatures",
  "Privacy policy for DLK Clothing Signatures Limited.",
  "/privacy-policy"
);

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Privacy policy
          </h1>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-ink">
            {SITE_INFO.legalName} (a division of {SITE_INFO.divisionOf}),{" "}
            {SITE_INFO.address}
          </p>
          <div className="mt-8 max-w-[70ch] space-y-6 text-sm leading-relaxed">
            <section>
              <h2 className="font-semibold">Who this policy covers</h2>
              <p>
                {SITE_INFO.legalName} is responsible for personal data collected
                through this catalogue and through enquiries you send to us
                through website forms, email, WhatsApp or phone.
              </p>
            </section>
            <section>
              <h2 className="font-semibold">What we collect and why</h2>
              <p>
                When you contact us, we use the name, contact details, company
                information and order or quote details you choose to provide. We
                use this information to answer your request, prepare a quote or
                take steps toward fulfilling an order. We may retain transaction
                records to meet legal obligations. Our hosting provider may
                process IP addresses and request details to operate the site,
                troubleshoot errors and protect it from abuse, in support of our
                legitimate interests.
              </p>
            </section>
            <section>
              <h2 className="font-semibold">Storage on your device</h2>
              <p>
                The website uses browser storage to keep your selected catalogue
                items on the device you use. You can remove them by clearing the
                list or your browser’s site data.
              </p>
            </section>
            <section>
              <h2 className="font-semibold">
                Sharing and international transfers
              </h2>
              <p>
                When you submit a website enquiry, our email delivery provider
                processes the details needed to deliver it. When you choose
                WhatsApp or an email application, the message is handed to that
                service for you to send. We share information as needed with
                providers that support hosting and communications and, when an
                order requires it, fulfilment and delivery. We may also disclose
                information when legally required. Where personal data is
                processed outside Nigeria, we use a transfer basis permitted by
                Nigerian data protection law.
              </p>
            </section>
            <section>
              <h2 className="font-semibold">Retention and your rights</h2>
              <p>
                We keep enquiry records for as long as needed to handle the
                enquiry and any follow-up. Order and accounting records may be
                kept longer for legal recordkeeping or dispute resolution.
                Depending on the circumstances, you may request access,
                correction, deletion, restriction or portability, object to
                processing, or withdraw consent where processing relies on it.
                You may also{" "}
                <a className="underline" href="https://ndpc.gov.ng/">
                  contact the Nigeria Data Protection Commission
                </a>{" "}
                to make a complaint.
              </p>
            </section>
            <section>
              <h2 className="font-semibold">Contact us about privacy</h2>
              <p>
                Email{" "}
                <a className="underline" href={`mailto:${SITE_INFO.email}`}>
                  {SITE_INFO.email}
                </a>{" "}
                or call{" "}
                <a
                  className="underline"
                  href={`tel:${SITE_INFO.phone.replaceAll(" ", "")}`}
                >
                  {SITE_INFO.phone}
                </a>
                . Please keep passwords, payment card details and sensitive
                documents out of ordinary email.
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </main>
  );
}
