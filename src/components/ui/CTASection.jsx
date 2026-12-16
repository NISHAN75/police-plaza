import Button from './Button.jsx';
import Container from './Container.jsx';

function Skyline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 150"
      fill="none"
      className="h-full w-full"
      preserveAspectRatio="xMidYMax meet"
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <path d="M0 148h360M18 148V88h36v60M26 88V68h20v20M63 148V48h46v100M73 48V27h26v21M117 148V77h40v71M124 77V58h26v19M166 148V32h54v116M176 32V13h34v19M229 148V64h42v84M238 64V44h24v20M280 148V91h62v57M291 91V73h39v18" />
        <path d="M78 63h6m10 0h6M78 78h6m10 0h6m-20 15h6m10 0h6m-20 15h6m10 0h6m-20 15h6m10 0h6M178 49h8m10 0h8m-26 17h8m10 0h8m-26 17h8m10 0h8m-26 17h8m10 0h8m-26 17h8m10 0h8M240 82h7m10 0h7m-24 18h7m10 0h7m-24 18h7m10 0h7" />
      </g>
    </svg>
  );
}

export default function CTASection({
  eyebrow = '',
  title = 'Let’s build something',
  highlight = 'exceptional.',
  buttonLabel = 'Get in touch',
  buttonTo = '/contact',
  buttonHref,
  secondaryButtonLabel,
  secondaryButtonHref,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-10 text-center text-white md:py-12">
      <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 text-gold opacity-25">
        <Skyline />
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 scale-x-[-1] text-gold opacity-25">
        <Skyline />
      </div>
      <Container className="relative">
        {eyebrow && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light">
            <span className="mr-3 inline-block h-px w-8 align-middle bg-gold" />
            {eyebrow}
            <span className="ml-3 inline-block h-px w-8 align-middle bg-gold" />
          </p>
        )}
        <h2 className="mx-auto max-w-3xl font-heading text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl">
          {title} <span className="text-gold">{highlight}</span>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            href={buttonHref}
            to={buttonHref ? undefined : buttonTo}
            arrow
          >
            {buttonLabel}
          </Button>
          {secondaryButtonLabel && secondaryButtonHref && (
            <Button href={secondaryButtonHref} variant="outline" arrow>
              {secondaryButtonLabel}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
