import Reveal from '@/components/ui/home/Reveal';
import { appCutouts, appScreens } from '@/assets/appScreens';

/**
 * Introduce investing for beginners and explain the current practice option.
 *
 * Leads with whose account it is (owner, 2026-12-08, after comparing Atlas Trade
 * AI's site): the investor connects a brokerage account they own, at a regulated
 * stockbroker that holds the money; Revridge is the app on top. Alpaca is named
 * once, with what it is, because most visitors have never heard of it. Every
 * claim here is one PRODUCT.md already makes: Alpaca opens and holds the account,
 * view and trading permissions are granted separately, Revridge never asks for
 * the Alpaca password, and live trading is not available yet.
 */
const steps = [
  {
    title: 'Open your own brokerage account',
    copy: 'Sign up with Alpaca, a regulated U.S. stockbroker. Alpaca checks your identity and holds your money and shares. Revridge never does.',
  },
  {
    title: 'Connect it to Revridge',
    copy: 'Approve the connection on Alpaca\'s own page. You choose whether Revridge can only view your account or also place orders. Revridge never sees your password.',
  },
  {
    title: 'Learn and research',
    copy: 'Explore U.S. stocks in plain language and learn as you go, before deciding anything.',
  },
  {
    title: 'Practise first',
    copy: 'Place practice orders with virtual money and follow each one. Every order is yours to confirm.',
  },
];

export default function InvestStory() {
  return (
    <section
      id="invest"
      className="scroll-mt-20 overflow-hidden bg-[#00322D] py-20 text-white md:py-28"
      aria-labelledby="invest-title"
    >
      <div className="site-container grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <div>
          <Reveal>
            <h2 id="invest-title" className="display-lg max-w-[12ch] text-white">
              Your account. Your money. <span className="text-[#CAF300]">Your call.</span>
            </h2>
            <p className="lead-copy mt-6 max-w-[44ch] text-white/75">
              Revridge connects to a brokerage account you own, so your money stays with a regulated U.S. stockbroker, never with us. Start with practice money; real-money investing is not available yet.
            </p>
          </Reveal>

          <ol className="mt-12 grid gap-3">
            {steps.map(({ title, copy }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <li className="flex gap-5 rounded-[22px] bg-white/[.06] p-5 ring-1 ring-white/10 transition-colors hover:bg-white/[.1]">
                  <span className="tabular grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#CAF300] text-sm font-[760] text-[#00322D]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-[680] tracking-[-.02em] text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/70">{copy}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal y={56} className="relative mx-auto w-full max-w-[460px]">
          <img
            src={appCutouts.invest.src}
            alt={appScreens.invest.alt}
            width={appCutouts.invest.width}
            height={appCutouts.invest.height}
            className="mx-auto block w-[78%] max-w-[380px] drop-shadow-[0_40px_50px_rgba(0,0,0,.4)]"
            loading="lazy"
            decoding="async"
          />
          <p className="mt-3 text-center text-xs text-white/70">Illustrative screen and price.</p>
        </Reveal>
      </div>
    </section>
  );
}
