import Reveal from '@/components/ui/home/Reveal';

/** Product availability and the two ways to get started, in an editorial rail. */
const facts = [
  { title: 'Live on Google Play', detail: 'Android, available now' },
  { title: 'iOS public beta', detail: 'Join through TestFlight' },
  { title: 'Learn at your pace', detail: 'Clear lessons for every starting point' },
  { title: 'Plan for your goals', detail: 'Keep your next steps in view' },
];

export default function TrustStrip() {
  return (
    <section className="bg-white py-16 md:py-20" aria-labelledby="revridge-at-a-glance">
      <div className="site-container grid items-start gap-10 lg:grid-cols-[minmax(0,0.91fr)_minmax(0,1.09fr)] lg:gap-14">
        <Reveal className="pt-2">
          <span className="mb-8 block h-1 w-[34px] bg-[color:var(--brand-lime)]" aria-hidden="true" />
          <h2
            id="revridge-at-a-glance"
            className="max-w-[20ch] text-[clamp(1.75rem,3.2vw,2.625rem)] font-[680] leading-[1.07] tracking-[-0.035em]"
          >
            One app for learning, planning, investing, and tracking what you build
          </h2>
        </Reveal>

        <div className="border-t border-[#BFCAC5]">
          {facts.map(({ title, detail }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <div className="grid gap-1 border-b border-[color:var(--line)] py-[18px] transition-[padding-left,color] duration-200 hover:pl-2 hover:text-[color:var(--brand-teal)] sm:grid-cols-[minmax(0,1fr)_minmax(0,0.88fr)] sm:items-baseline sm:gap-5">
                <h3 className="text-lg font-[680] leading-[1.22] tracking-[-0.025em]">{title}</h3>
                <p className="text-sm leading-[1.4] text-[color:var(--muted-ink)]">{detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
