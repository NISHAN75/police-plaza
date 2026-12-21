import { motion } from "framer-motion";
import Container from "../ui/Container.jsx";
import LineHeading from "./LineHeading.jsx";

// Text change korte hole shudhu ei duita object edit koro
const chairman = {
  name: "S K Badal",
  role: "Management & Administration",
  title: "Chairman, Police Plaza, Sreenagar, Munshiganj",
  photo: "/images/about/about-img.jpg",
  quote:
    "Police Plaza, Sreenagar, Munshiganj is more than a building – it’s a vision to create a vibrant commercial community in our city. We are committed to delivering excellence, creating value and contributing to a better, brighter future for all.",
};

const shareholders = {
  heading: "Our Shareholders",
  role: "Valued Shareholders",
  quote:
    "Together, we are building more than a business – we are building opportunities for generations. Thank you for your continued trust and support in our journey.",
};

// Chobi na pele ei silhouette dekhabe
const photoFallback =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120'><rect width='100' height='120' fill='#0B1F3A'/><circle cx='50' cy='42' r='20' fill='#C9A24D'/><path d='M12 120c0-26 17-40 38-40s38 14 38 40z' fill='#C9A24D'/></svg>",
  );

const cardClass =
  "overflow-hidden rounded-lg border border-gold-border bg-[#fffdf8] shadow-[0_2px_14px_rgba(201,162,77,0.22)]";

const cardMotion = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

// Gold “ chinho + italic quote
function QuoteText({ children }) {
  return (
    <div className="mt-4 flex items-start gap-2">
      <span
        aria-hidden="true"
        className="-mt-1 font-heading text-5xl font-bold leading-none text-gold"
      >
        &ldquo;
      </span>
      <p className="font-heading text-[13px] italic leading-[1.65] text-navy">
        {children}
      </p>
    </div>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 sm:w-56" role="img" aria-label="Shareholders">
      <defs>
        <linearGradient id="pp-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#E6C27A" />
          <stop offset="1" stopColor="#C9A24D" />
        </linearGradient>
      </defs>
      <g fill="#173A80">
        {/* left & right */}
        <circle cx="62" cy="66" r="15" />
        <path d="M34 112c0-22 11-33 28-33s28 11 28 33z" />
        <circle cx="178" cy="66" r="15" />
        <path d="M150 112c0-22 11-33 28-33s28 11 28 33z" />
      </g>
      {/* center (cream outline diye alada kora) */}
      <g fill="#173A80" stroke="#FFFDF8" strokeWidth="4">
        <circle cx="120" cy="38" r="21" />
        <path d="M82 112c0-30 16-47 38-47s38 17 38 47z" />
      </g>
      {/* gold swoosh */}
      <path d="M4 134C70 100 170 100 236 134 170 116 70 116 4 134Z" fill="url(#pp-gold)" />
      <path d="M62 146C105 128 165 126 214 140 165 138 105 140 62 146Z" fill="url(#pp-gold)" />
    </svg>
  );
}

export default function ChairmanMessage({ headingClass }) {
  return (
    <section className="bg-cream py-8">
      <Container>
        <LineHeading>
          <span className={headingClass}>Chairman &amp; Shareholders Message</span>
        </LineHeading>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Chairman card: bame photo, dane text */}
          <motion.article
            {...cardMotion}
            className={`grid sm:grid-cols-[46%_1fr] ${cardClass}`}
          >
            <img
              src={chairman.photo}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = photoFallback;
              }}
              alt={chairman.name}
              className="h-auto w-full object-cover object-top sm:h-full sm:min-h-72"
            />
            <div className="flex flex-col px-5 py-6">
              <h3 className="font-heading text-3xl font-semibold leading-tight text-navy">
                {chairman.name}
              </h3>
              <p className="mt-1 font-heading text-base font-medium text-gold-dark">
                {chairman.role}
              </p>
              <QuoteText>{chairman.quote}</QuoteText>
              <div className="mt-auto pt-4 text-right">
                <p className="font-script text-3xl leading-none text-navy">{chairman.name}</p>
                <p className="mt-1 text-xs font-semibold text-navy">{chairman.title}</p>
              </div>
            </div>
          </motion.article>

          {/* Shareholders card: bame icon, dane text */}
          <motion.article
            {...cardMotion}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`grid items-center gap-4 p-6 sm:grid-cols-[42%_1fr] ${cardClass}`}
          >
            <div className="flex justify-center">
              <PeopleIcon />
            </div>
            <div>
              <h3 className="font-heading text-3xl font-semibold leading-tight text-navy">
                {shareholders.heading}
              </h3>
              <p className="mt-1 font-heading text-base font-medium text-gold-dark">
                {shareholders.role}
              </p>
              <QuoteText>{shareholders.quote}</QuoteText>
            </div>
          </motion.article>
        </div>
      </Container>
    </section>
  );
}