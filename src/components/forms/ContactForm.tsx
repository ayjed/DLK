"use client";

import { submitContactAction } from "@/app/contact/actions";
import { EnquiryForm, EnquiryField, enquiryInputClass } from "./EnquiryForm";

export function ContactForm() {
  return (
    <EnquiryForm action={submitContactAction} submitLabel="Send message">
      {(errors) => (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <EnquiryField name="name" label="Full name *" errors={errors}>
              <input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={120}
                required
                className={enquiryInputClass}
                aria-invalid={!!errors.name}
              />
            </EnquiryField>
            <EnquiryField name="email" label="Email *" errors={errors}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                className={enquiryInputClass}
                aria-invalid={!!errors.email}
              />
            </EnquiryField>
            <EnquiryField name="phone" label="Phone (optional)" errors={errors}>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={32}
                className={enquiryInputClass}
                aria-invalid={!!errors.phone}
              />
            </EnquiryField>
            <EnquiryField
              name="organisation"
              label="Organisation (optional)"
              errors={errors}
            >
              <input
                id="organisation"
                name="organisation"
                autoComplete="organization"
                maxLength={160}
                className={enquiryInputClass}
                aria-invalid={!!errors.organisation}
              />
            </EnquiryField>
          </div>
          <EnquiryField name="subject" label="Subject *" errors={errors}>
            <input
              id="subject"
              name="subject"
              maxLength={150}
              required
              className={enquiryInputClass}
              aria-invalid={!!errors.subject}
            />
          </EnquiryField>
          <EnquiryField name="message" label="Message *" errors={errors}>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={1500}
              required
              className={enquiryInputClass}
              aria-invalid={!!errors.message}
            />
          </EnquiryField>
        </>
      )}
    </EnquiryForm>
  );
}
