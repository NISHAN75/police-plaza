
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  Building2,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";
import Button from "../components/ui/Button.jsx";
import CTASection from "../components/ui/CTASection.jsx";
import Container from "../components/ui/Container.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import {
  corporateOfficeAddress,
  directionsUrl,
  emailAddresses,
  mapEmbedUrl,
  officeHours,
  officeSchedule,
  phoneNumbers,
  siteOfficeAddress,
} from "../data/siteData.js";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const contactCards = [
  {
    title: "Phone Number",
    description: "Get in touch with us",
    items: phoneNumbers.map((number) => ({
      value: number,
      href: `tel:${number.replace(/[^\d+]/g, "")}`,
    })),
    Icon: Phone,
  },
  {
    title: "Email Address",
    description: "Drop us an email",
    items: emailAddresses.map((address) => ({
      value: address,
      href: `mailto:${address}`,
    })),
    Icon: Mail,
  },
  {
    title: "Office Address",
    description: "Visit our office",
    items: [
      {
        label: "Site Office",
        value: siteOfficeAddress,
      },
      {
        label: "Corporate Office",
        value: corporateOfficeAddress,
      },
    ],
    Icon: MapPin,
  },
  {
    title: "Office Hours",
    description: officeHours,
    Icon: Clock3,
  },
];

function getFieldError(field, value) {
  const trimmedValue = value.trim();

  if (field === "fullName" && !trimmedValue) {
    return "Please enter your full name.";
  }

  if (field === "email") {
    if (!trimmedValue) return "Please enter your email address.";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)) {
      return "Please enter a valid email address.";
    }
  }

  if (field === "phone" && trimmedValue) {
    const compactNumber = trimmedValue.replace(/[^\d+]/g, "");

    if (!/^(?:(?:\+?880)?0?)1\d{9}$/.test(compactNumber)) {
      return "Enter a valid phone number, with or without the +880 prefix.";
    }
  }

  if (field === "message" && !trimmedValue) {
    return "Please enter a message.";
  }

  return "";
}

function ContactField({
  id,
  label,
  required,
  error,
  className = "",
  children,
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-navy"
      >
        {label}
        {required && (
          <>
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </label>

      {children}

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "block w-full rounded-sm border border-gold-border bg-white px-3.5 py-3 text-sm text-navy placeholder:text-text-muted/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25";

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [imageAvailable, setImageAvailable] = useState(true);

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setSubmitted(false);
    setSubmitError("");

    setErrors((current) => {
      if (!current[name]) return current;

      const next = { ...current };
      delete next[name];

      return next;
    });
  };

  const validateForm = () => {
    const nextErrors = {};

    for (const field of ["fullName", "email", "phone", "message"]) {
      const error = getFieldError(field, formData[field]);

      if (error) nextErrors[field] = error;
    }

    return nextErrors;
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const error = getFieldError(name, value);

    setErrors((current) => {
      const next = { ...current };

      if (error) next[name] = error;
      else delete next[name];

      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm();

    setErrors(nextErrors);
    setSubmitted(false);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || "Not provided",
          subject: formData.subject || "General Inquiry",
          message: formData.message.trim(),
          time: new Date().toLocaleString("en-BD", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setSubmitted(true);
      setFormData(initialForm);
      setErrors({});
    } catch (error) {
      console.error("EmailJS error:", error);

      setSubmitError(
        "Sorry, your message could not be sent. Please try again or contact us by phone."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Let's Connect."
        highlight="Connect."
        subtitle="We would love to hear from you."
        image="/images/hero.svg"
        compact
      />

      <section
        aria-label="Contact information"
        className="bg-cream py-8 md:py-10"
      >
        <Container>
          <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {contactCards.map(
              ({ title, description, items, Icon }) => (
                <article
                  key={title}
                  className="flex min-h-40 flex-col items-center justify-center rounded-sm border border-gold-border bg-white/70 px-3 py-5 text-center sm:px-5"
                >
                  <Icon
                    aria-hidden="true"
                    className="mb-3 h-6 w-6 text-gold-dark"
                    strokeWidth={1.7}
                  />

                  <h2 className="font-heading text-base font-semibold text-navy sm:text-lg">
                    {title}
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-text-muted sm:text-sm">
                    {description}
                  </p>

                  {items?.map((item) => (
                    <div key={item.value} className="mt-1 max-w-full">
                      {item.label && (
                        <p className="text-xs font-semibold text-navy">
                          {item.label}
                        </p>
                      )}

                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-words text-xs font-medium text-navy underline decoration-gold/60 underline-offset-2 hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="max-w-full break-words text-xs leading-5 text-navy sm:text-sm">
                          {item.value}
                        </p>
                      )}
                    </div>
                  ))}
                </article>
              )
            )}
          </div>
        </Container>
      </section>

      <section className="bg-cream pb-14 pt-5 md:pb-20 md:pt-8">
        <Container className="grid items-stretch gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="relative min-h-[360px] overflow-hidden rounded-sm bg-navy-lighter sm:aspect-[4/3] lg:aspect-auto lg:min-h-[620px]">
            {imageAvailable ? (
              <img
                src="/images/building-1.svg"
                alt="Placeholder illustration of a Police Plaza, Sreenagar, Munshiganj commercial building"
                onError={() => setImageAvailable(false)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[360px] items-center justify-center bg-gradient-to-br from-navy-lighter to-navy">
                <Building2
                  aria-hidden="true"
                  className="h-24 w-24 text-gold/60"
                  strokeWidth={0.8}
                />
              </div>
            )}
          </div>

          <div className="py-2 lg:py-5">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              Send Us a Message
            </p>

            <h2 className="font-heading text-3xl font-semibold text-navy sm:text-4xl">
              Get in Touch
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-text-muted">
              Have a question, suggestion, or business inquiry? Fill out the form
              below and we&apos;ll get back to you as soon as possible.
            </p>

            <form
              className="mt-6 space-y-4"
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <ContactField
                  id="contact-full-name"
                  label="Full Name"
                  required
                  error={errors.fullName}
                >
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={updateField}
                    onBlur={handleBlur}
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName
                        ? "contact-full-name-error"
                        : undefined
                    }
                    className={`${inputClass} ${
                      errors.fullName
                        ? "border-red-600 focus:border-red-600 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </ContactField>

                <ContactField
                  id="contact-email"
                  label="Email Address"
                  required
                  error={errors.email}
                >
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={updateField}
                    onBlur={handleBlur}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={`${inputClass} ${
                      errors.email
                        ? "border-red-600 focus:border-red-600 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </ContactField>

                <ContactField
                  id="contact-phone"
                  label="Phone Number"
                  error={errors.phone}
                >
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+880 1XXX XXXXXX"
                    value={formData.phone}
                    onChange={updateField}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "contact-phone-error" : undefined
                    }
                    className={`${inputClass} ${
                      errors.phone
                        ? "border-red-600 focus:border-red-600 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </ContactField>

                <ContactField id="contact-subject" label="Subject">
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={updateField}
                    className={`${inputClass} ${
                      formData.subject ? "" : "text-text-muted"
                    }`}
                  >
                    <option value="">Select a subject</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Rent a Space">Rent a Space</option>
                    <option value="Buy a Space">Buy a Space</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </ContactField>
              </div>

              <ContactField
                id="contact-message"
                label="Your Message"
                required
                error={errors.message}
              >
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={updateField}
                  onBlur={handleBlur}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={`${inputClass} min-h-32 resize-y ${
                    errors.message
                      ? "border-red-600 focus:border-red-600 focus:ring-red-200"
                      : ""
                  }`}
                />
              </ContactField>

              <Button
                type="submit"
                arrow
                disabled={isSubmitting}
                className="w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Submit Message"}
              </Button>

              {submitted && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-sm border border-emerald-700/20 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                >
                  Thank you for your message. We&apos;ll be in touch soon.
                </p>
              )}

              {submitError && (
                <p
                  role="alert"
                  className="rounded-sm border border-red-600/20 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {submitError}
                </p>
              )}
            </form>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-12 md:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.9fr_0.85fr] lg:gap-9">
          <div className="min-h-[280px] overflow-hidden rounded-sm border border-gold-border bg-white">
            <iframe
              title="Map showing Sreenagar Bazar, Munshigonj"
              src={mapEmbedUrl}
              className="h-full min-h-[280px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:px-2">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              Our Location
            </p>

            <h2 className="font-heading text-3xl font-semibold text-navy">
              Find Us Here
            </h2>

            <p className="mt-3 text-sm leading-6 text-text-muted">
              Visit our offices for more information or get directions.
            </p>

            <div className="mt-5 flex items-start gap-3">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
              />

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-navy">
                    Site Office
                  </p>
                  <p className="text-sm leading-6 text-navy">
                    {siteOfficeAddress}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-navy">
                    Corporate Office
                  </p>
                  <p className="text-sm leading-6 text-navy">
                    {corporateOfficeAddress}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b border-gold pb-1 text-sm font-semibold text-navy transition-colors hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Get Directions <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>

          <div className="border-t border-gold/60 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              Office Hours
            </p>

            <h2 className="font-heading text-3xl font-semibold text-navy">
              Our Hours
            </h2>

            <p className="mt-3 text-sm leading-6 text-text-muted">
              We are open during the following hours:
            </p>

            <table className="mt-5 w-full border-collapse text-sm">
              <caption className="sr-only">
                Weekly office opening hours
              </caption>

              <tbody>
                {officeSchedule.map(({ days, hours }, index) => (
                  <tr
                    key={days}
                    className={
                      index === 0
                        ? "border-y border-gold-border"
                        : "border-b border-gold-border"
                    }
                  >
                    <th
                      scope="row"
                      className="py-3 text-left font-medium text-navy"
                    >
                      {days}
                    </th>

                    <td className="py-3 text-right text-text-muted">
                      {hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Have a Business Inquiry?"
        title="Let's Build Something"
        highlight="Great Together."
        buttonLabel="Call Us"
        buttonHref={
          phoneNumbers[0]
            ? `tel:${phoneNumbers[0].replace(/[^\d+]/g, "")}`
            : "tel:"
        }
        secondaryButtonLabel="Email Us"
        secondaryButtonHref={
          emailAddresses[0]
            ? `mailto:${emailAddresses[0]}`
            : "mailto:"
        }
      />
    </>
  );
}
