import { Check, FileCheck2, Landmark, Route } from 'lucide-react';
import Reveal from '@/components/ui/home/Reveal';

const steps = [
  { title: 'Explore U.S. stocks', copy: 'Review supported securities and decide what to practise.', icon: Landmark },
  { title: 'Open your brokerage account', copy: 'Sign up with Alpaca, a regulated U.S. stockbroker. Alpaca opens your account and checks your identity on its own site.', icon: FileCheck2 },
  { title: 'Choose your permissions', copy: 'Connect it to Revridge and choose whether Revridge can only view your account or also place orders you confirm.', icon: Route },
  { title: 'Practise with virtual money', copy: 'Follow paper order status in Revridge. Live trading awaits Alpaca approval and release.', icon: Check },
];

export default function HowExecutionWorks() {
  return (
    <section className="bg-[#F5F7F6] py-20 md:py-28" aria-labelledby="execution-title">
      <div className="site-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="execution-title" className="display-lg mx-auto max-w-[14ch]">What happens when you invest.</h2>
          <p className="lead-copy mx-auto mt-6 max-w-[48ch] text-[color:var(--muted-ink)]">Your money stays in your own brokerage account. Revridge is the app you use; Alpaca, the stockbroker, handles account services, funding, execution, settlement, and custody.</p>
        </Reveal>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, copy, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <li className="flex h-full flex-col rounded-[28px] bg-white p-7">
                <span className="lime-marker grid h-12 w-12 place-items-center rounded-full"><Icon size={20} /></span>
                <span className="tabular mt-8 text-sm font-[700] text-[color:var(--meta-ink)]">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-1 text-xl font-[680] tracking-[-.025em]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[color:var(--meta-ink)]">{copy}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
