import BakeryOrder from "./bakery-order";
import KitchenNote from "./kitchen-note";
import ScrollReveal from "./scroll-reveal";

const marginDoodles = [
  {
    id: "cupcake",
    position: "top-[135px] left-[2.5%] -rotate-12 text-[var(--caramel)] opacity-35",
    svg: (
      <svg width="82" height="82" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 32c0-9 7-16 16-16s16 7 16 16" fill="var(--butter)" fillOpacity="0.35" />
        <path d="M12 32h40l-4 18H16l-4-18Z" fill="var(--caramel)" fillOpacity="0.28" />
        <circle cx="32" cy="14" r="3.5" fill="var(--jam)" fillOpacity="0.45" stroke="none" />
      </svg>
    ),
  },
  {
    id: "pretzel-top-right",
    position: "top-[175px] right-[5.5%] rotate-[16deg] text-[var(--caramel)] opacity-35",
    svg: (
      <svg width="74" height="74" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 44c-8 0-12-8-8-16 4-8 14-10 18-2 4-8 14-6 18 2 4 8 0 16-8 16-7 0-10-6-10-6s-3 6-10 6Z" />
      </svg>
    ),
  },
  {
    id: "baguette-left",
    position: "top-[410px] left-[6%] rotate-[18deg] text-[var(--caramel)] opacity-30",
    svg: (
      <svg width="88" height="88" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="32" cy="32" rx="22" ry="11" transform="rotate(-24 32 32)" fill="var(--butter)" fillOpacity="0.3" />
        <path d="M23 28l3 7M31 24l3 7M39 20l3 7" />
      </svg>
    ),
  },
  {
    id: "toast-right",
    position: "top-[460px] right-[2.5%] -rotate-12 text-[var(--caramel)] opacity-35",
    svg: (
      <svg width="76" height="76" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 26c-4 0-6-4-4-8 2-4 8-6 20-6s18 2 20 6c2 4 0 8-4 8v22a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V26Z" fill="var(--butter)" fillOpacity="0.35" />
        <circle cx="27" cy="34" r="1.8" fill="currentColor" stroke="none" />
        <circle cx="37" cy="34" r="1.8" fill="currentColor" stroke="none" />
        <path d="M29 38c1.5 2 4.5 2 6 0" />
      </svg>
    ),
  },
  {
    id: "croissant-lower-left",
    position: "top-[1780px] left-[4%] -rotate-12 text-[var(--caramel)] opacity-35",
    svg: (
      <svg width="82" height="82" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 40c-4-8 2-18 18-18s22 10 18 18c-4 6-10 4-18 4s-14 2-18-4Z" fill="var(--butter)" fillOpacity="0.35" />
        <path d="M24 24l3 18M40 24l-3 18" />
      </svg>
    ),
  },
  {
    id: "mug-lower-right",
    position: "top-[1880px] right-[4%] rotate-12 text-[var(--jam)] opacity-25",
    svg: (
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 26h26v16a10 10 0 0 1-10 10h-6a10 10 0 0 1-10-10V26Z" fill="var(--butter)" fillOpacity="0.3" />
        <path d="M42 30h5a5 5 0 0 1 0 10h-5" />
        <path d="M24 18c0-3 2-4 2-6M32 18c0-3 2-4 2-6" />
      </svg>
    ),
  },
] as const;

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <ScrollReveal />
      {marginDoodles.map((doodle, index) => (
        <div
          key={doodle.id}
          aria-hidden="true"
          className={`pointer-events-none absolute hidden min-[1280px]:block ${doodle.position}`}
        >
          <span
            className="doodle-float"
            style={{
              animationDelay: `${(index * 0.7).toFixed(1)}s`,
              animationDuration: `${6.2 + (index % 4) * 0.8}s`,
            }}
          >
            {doodle.svg}
          </span>
        </div>
      ))}
      <div className="cloth" />
      <BakeryOrder
        story={
            <section className="py-[54px] two grid grid-cols-[1fr_1fr] gap-[44px]" id="story" data-reveal="">
              <div>
                <p
                  className="m-0 text-lg leading-none text-[var(--jam)]"
                  style={{ fontFamily: "Gaegu, cursive" }}
                >
                  Est. one dented cake tin
                </p>
                <h2 className="mt-1">Our story</h2>
                <p>It started with one dented cake tin and a birthday nobody wanted to buy a cake for. Then a neighbour asked for one, and then her cousin did.</p>
                <p>We still bake in the same home kitchen, in small batches, and taste the batter more often than we should.</p>
              </div>
              <div className="note">What goes in: real butter, good cocoa, fruit that is actually ripe, and patience.</div>
            </section>
        }
      >
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-0 border-b-2 border-dotted border-[var(--check)] pt-6 pb-4"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 whitespace-nowrap no-underline"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--jam)]"
              aria-hidden="true"
            >
              <path d="M12 3c1 1 1.2 2 .4 3.2-.8 1-.4 1.8-.4 1.8" />
              <path d="M5 13h14l-1.2 6a2 2 0 0 1-2 1.6H8.2a2 2 0 0 1-2-1.6L5 13Z" />
              <path d="M4 13c0-2.2 3.6-4 8-4s8 1.8 8 4" />
            </svg>
            <b className="text-lg tracking-tight">Little Tin Bakehouse</b>
          </a>
          <div className="flex flex-wrap items-center gap-1.5 text-[0.95rem]">
            <a className="rounded-full px-3 py-1 whitespace-nowrap no-underline transition hover:bg-[var(--butter)]" href="#menu">Bakes</a>
            <a className="rounded-full px-3 py-1 whitespace-nowrap no-underline transition hover:bg-[var(--butter)]" href="#cakes">Cakes</a>
            <a className="rounded-full px-3 py-1 whitespace-nowrap no-underline transition hover:bg-[var(--butter)]" href="#story">Our story</a>
            <a className="rounded-full px-3 py-1 whitespace-nowrap no-underline transition hover:bg-[var(--butter)]" href="#photos">Photos</a>
            <a className="rounded-full px-3 py-1 whitespace-nowrap no-underline transition hover:bg-[var(--butter)]" href="#reviews">Reviews</a>
            <a className="rounded-full px-3 py-1 whitespace-nowrap no-underline transition hover:bg-[var(--butter)]" href="#faq">FAQ</a>
            <a
              className="ml-1 rounded-full bg-[var(--jam)] px-4 py-1.5 font-bold whitespace-nowrap text-[var(--bg)] no-underline transition hover:brightness-105"
              href="#order"
            >
              Order
            </a>
          </div>
        </nav>
        <header>
          <div>
            {/* <p className="mt-0 mb-2 inline-flex items-center gap-2 rounded-full bg-[var(--butter)] px-3 py-1 text-sm font-bold text-[var(--jam)]">
              <span aria-hidden="true">🥐</span> Small-batch home bakery
            </p> */}
            <h1>Baked at home, the slow way.</h1>
            <p className="mt-4 mb-6">Small batches of cakes, cookies and bread from one busy kitchen. Tell us a day ahead and yours comes out of the oven that morning.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a className="btn" href="#menu">Choose your bakes</a>
              <a className="font-bold underline underline-offset-4" href="#cakes">
                Celebration cakes →
              </a>
            </div>
          </div>
          <KitchenNote />
        </header>
      </BakeryOrder>
      <div className="mx-auto max-w-[920px] px-[22px]">
        <section className="py-[54px]" id="reviews" data-reveal="">
          <h2>Kind words</h2>
          <p className="mt-0 mb-6">These are sample reviews to show the layout. Real customer words will go here.</p>
          <div className="grid gap-5 sm:grid-cols-3">
            <blockquote className="review-card m-0 flex flex-col justify-between gap-4">
              <p className="m-0 text-lg leading-snug" style={{ fontFamily: "Gaegu, cursive" }}>
                “The cake was soft, not too sweet, and gone in ten minutes.”
              </p>
              <footer className="text-sm font-bold text-[var(--jam)]">— Sample review 1</footer>
            </blockquote>
            <blockquote className="review-card m-0 flex flex-col justify-between gap-4 sm:translate-y-1">
              <p className="m-0 text-lg leading-snug" style={{ fontFamily: "Gaegu, cursive" }}>
                “Cookies tasted like someone’s mum made them.”
              </p>
              <footer className="text-sm font-bold text-[var(--jam)]">— Sample review 2</footer>
            </blockquote>
            <blockquote className="review-card m-0 flex flex-col justify-between gap-4">
              <p className="m-0 text-lg leading-snug" style={{ fontFamily: "Gaegu, cursive" }}>
                “Ordered a birthday cake and it looked just how we asked.”
              </p>
              <footer className="text-sm font-bold text-[var(--jam)]">— Sample review 3</footer>
            </blockquote>
          </div>
        </section>
        <section className="py-[54px]" id="faq" data-reveal="">
          <h2>Common questions</h2>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <details className="w-full">
              <summary>
                <b>Do you make eggless cakes?</b>
              </summary>
              <p className="mt-2 mb-0">Yes, ask for eggless when you order.</p>
            </details>
          </div>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <details className="w-full">
              <summary>
                <b>Do you deliver?</b>
              </summary>
              <p className="mt-2 mb-0">Pickup is free. Ask us on WhatsApp about delivery to your area.</p>
            </details>
          </div>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <details className="w-full">
              <summary>
                <b>How should I store my bakes?</b>
              </summary>
              <p className="mt-2 mb-0">Keep cream cakes in the fridge. Cookies stay crisp in an airtight tin.</p>
            </details>
          </div>
        </section>
      </div>
      <footer
        className="relative overflow-hidden bg-[var(--mocha)] pt-16 pb-12 text-[#fdf6e9]"
        data-reveal=""
      >
        {/* Layered caramel & cocoa waves at top (Reference #2) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 h-14 w-full"
          fill="none"
        >
          <path
            d="M0 0h1200v28c-160 34-310 18-470-6S410-4 240 28C145 46 65 44 0 24V0Z"
            fill="var(--bg)"
          />
          <path
            d="M0 32c150 28 290 12 450-10s330-22 500 8c95 16 175 18 250 4"
            stroke="var(--caramel)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>

        <div className="relative z-10 mx-auto flex max-w-[920px] flex-col items-center justify-between gap-8 px-[22px] sm:flex-row sm:items-end">
          {/* Kawaii toast & cupcake + bunting flags (Reference #4) */}
          <div className="flex items-end gap-4">
            <svg width="118" height="92" viewBox="0 0 118 92" fill="none" aria-hidden="true">
              {/* Bunting flags */}
              <path d="M8 14Q54 2 104 16" stroke="#fdf6e9" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
              <path d="M16 12l7 13 8-14Z" fill="var(--butter)" />
              <path d="M36 9l7 13 8-13Z" fill="var(--jam)" />
              <path d="M56 8l7 13 8-12Z" fill="var(--leaf)" />
              <path d="M76 11l7 13 8-11Z" fill="var(--caramel)" />

              {/* Cupcake */}
              <path d="M18 60c0-8 6-14 14-14s14 6 14 14" fill="#fdf6e9" stroke="#43261b" strokeWidth="2" />
              <path d="M15 60h34l-3 18H18l-3-18Z" fill="var(--caramel)" stroke="#43261b" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="32" cy="45" r="3.5" fill="var(--jam)" />

              {/* Cute smiling toast */}
              <path
                d="M52 44c-4 0-6-4-4-8 2-4 7-6 18-6s16 2 18 6c2 4 0 8-4 8v30a4 4 0 0 1-4 4H56a4 4 0 0 1-4-4V44Z"
                fill="#fdf6e9"
                stroke="#43261b"
                strokeWidth="2.2"
              />
              <rect x="57" y="29" width="8" height="6" rx="1.5" fill="var(--butter)" stroke="#43261b" strokeWidth="1.5" />
              <circle cx="62" cy="54" r="1.8" fill="#43261b" />
              <circle cx="72" cy="54" r="1.8" fill="#43261b" />
              <path d="M64 58c1.5 2 4.5 2 6 0" stroke="#43261b" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="58" cy="57" r="2.2" fill="var(--jam)" opacity="0.45" />
              <circle cx="76" cy="57" r="2.2" fill="var(--jam)" opacity="0.45" />
            </svg>
            <div>
              <p
                className="m-0 text-lg leading-none text-[#f7dc8c]"
                style={{ fontFamily: "Gaegu, cursive" }}
              >
                Fresh from our oven
              </p>
              <h3 className="mt-1 text-2xl text-[#fdf6e9]">Come hungry.</h3>
              <p className="mt-1.5 mb-0 text-sm text-[#fdf6e9]/85">
                Pickup from our doorstep · Tue to Sun, 10 am to 7 pm
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 sm:items-end">
            <div className="flex flex-wrap justify-center gap-3 text-sm font-bold">
              <a className="rounded-full bg-[#fdf6e9]/15 px-3.5 py-1 text-[#fdf6e9] no-underline transition hover:bg-[#fdf6e9]/25" href="#menu">
                Bakes
              </a>
              <a className="rounded-full bg-[#fdf6e9]/15 px-3.5 py-1 text-[#fdf6e9] no-underline transition hover:bg-[#fdf6e9]/25" href="#cakes">
                Cakes
              </a>
              <a className="rounded-full bg-[#fdf6e9]/15 px-3.5 py-1 text-[#fdf6e9] no-underline transition hover:bg-[#fdf6e9]/25" href="#order">
                Order
              </a>
              <a className="rounded-full bg-[#fdf6e9]/15 px-3.5 py-1 text-[#fdf6e9] no-underline transition hover:bg-[#fdf6e9]/25" href="#">
                Top ↑
              </a>
            </div>
            <p className="m-0 text-sm text-[#fdf6e9]/80" style={{ fontFamily: "Gaegu, cursive" }}>
              Little Tin Bakehouse · Made with real butter, good cocoa &amp; patience
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
