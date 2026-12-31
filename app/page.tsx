import BakeryOrder from "./bakery-order";

const marginDoodles = [
  // Upper hero & menu clusters
  {
    id: "cupcake",
    position: "top-[130px] left-[3%] -rotate-12 text-[var(--jam)] opacity-25",
    svg: (
      <svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 32c0-9 7-16 16-16s16 7 16 16" />
        <path d="M12 32h40l-4 18H16l-4-18Z" />
        <path d="M32 10v6" />
      </svg>
    ),
  },
  {
    id: "sparkle-top-left",
    position: "top-[215px] left-[9.5%] rotate-12 text-[var(--butter)] opacity-45",
    svg: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2Z" />
      </svg>
    ),
  },
  {
    id: "cookie",
    position: "top-[175px] right-[7%] rotate-[18deg] text-[var(--jam)] opacity-25",
    svg: (
      <svg width="62" height="62" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="20" />
        <circle cx="24" cy="26" r="2.2" fill="currentColor" />
        <circle cx="38" cy="24" r="2.2" fill="currentColor" />
        <circle cx="28" cy="38" r="2.2" fill="currentColor" />
        <circle cx="40" cy="36" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "croissant",
    position: "top-[420px] left-[7.5%] rotate-[15deg] text-[var(--leaf)] opacity-30",
    svg: (
      <svg width="84" height="84" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 40c-4-8 2-18 18-18s22 10 18 18c-4 6-10 4-18 4s-14 2-18-4Z" />
        <path d="M24 24l3 18M40 24l-3 18" />
      </svg>
    ),
  },
  {
    id: "cake-slice",
    position: "top-[490px] right-[2.5%] -rotate-[14deg] text-[var(--butter)] opacity-35",
    svg: (
      <svg width="74" height="74" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 46V30l36-10 4 26H12Z" />
        <path d="M12 38h40" />
        <circle cx="42" cy="16" r="4" />
      </svg>
    ),
  },
  // Mid-page menu & story clusters
  {
    id: "whisk",
    position: "top-[780px] left-[2.5%] -rotate-[18deg] text-[var(--jam)] opacity-20",
    svg: (
      <svg width="66" height="66" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 34v20" />
        <ellipse cx="32" cy="22" rx="10" ry="14" />
        <ellipse cx="32" cy="22" rx="5" ry="14" />
      </svg>
    ),
  },
  {
    id: "rolling-pin",
    position: "top-[860px] right-[8.5%] rotate-[24deg] text-[var(--leaf)] opacity-30",
    svg: (
      <svg width="76" height="76" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="16" y="25" width="32" height="14" rx="4" />
        <path d="M8 32h8M48 32h8" />
      </svg>
    ),
  },
  // Lower sections (story, cakes, photos, reviews)
  {
    id: "loaf",
    position: "top-[1680px] left-[6.5%] rotate-[8deg] text-[var(--butter)] opacity-35",
    svg: (
      <svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 44V30c0-10 8-16 20-16s20 6 20 16v14H12Z" />
        <path d="M22 22l4 8M32 20l4 8M42 22l4 8" />
      </svg>
    ),
  },
  {
    id: "mug",
    position: "top-[1820px] right-[3.5%] -rotate-[10deg] text-[var(--jam)] opacity-25",
    svg: (
      <svg width="68" height="68" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 26h26v16a10 10 0 0 1-10 10h-6a10 10 0 0 1-10-10V26Z" />
        <path d="M42 30h5a5 5 0 0 1 0 10h-5" />
        <path d="M24 18c0-3 2-4 2-6M32 18c0-3 2-4 2-6" />
      </svg>
    ),
  },
  {
    id: "sparkle-bottom-right",
    position: "top-[1765px] right-[9.5%] rotate-6 text-[var(--butter)] opacity-45",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2Z" />
      </svg>
    ),
  },
  {
    id: "wheat",
    position: "top-[2350px] left-[3%] rotate-[14deg] text-[var(--leaf)] opacity-30",
    svg: (
      <svg width="70" height="70" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 54V16" />
        <path d="M32 22c-6 0-10-4-10-10 6 0 10 4 10 10Z" />
        <path d="M32 22c6 0 10-4 10-10-6 0-10 4-10 10Z" />
        <path d="M32 34c-6 0-10-4-10-10 6 0 10 4 10 10Z" />
        <path d="M32 34c6 0 10-4 10-10-6 0-10 4-10 10Z" />
      </svg>
    ),
  },
] as const;

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      {marginDoodles.map((doodle) => (
        <div
          key={doodle.id}
          aria-hidden="true"
          className={`pointer-events-none absolute hidden min-[1280px]:block ${doodle.position}`}
        >
          {doodle.svg}
        </div>
      ))}
      <div className="cloth" />
      <BakeryOrder
        story={
            <section className="py-[54px] two grid grid-cols-[1fr_1fr] gap-[44px]" id="story">
              <div>
                <h2>Our story</h2>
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
          <div className="note">
            <span className="mb-1 block text-base text-[var(--jam)]">From the kitchen</span>
            Today the house smells of cinnamon.<br />Fair warning: the first tray of cookies never survives the family.
          </div>
        </header>
      </BakeryOrder>
      <div className="mx-auto max-w-[920px] px-[22px]">
        <section className="py-[54px]" id="reviews">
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
        <section className="py-[54px]" id="faq">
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
      <footer className="mx-auto max-w-[920px] border-t-2 border-dotted border-[var(--check)] px-[22px] py-[44px] text-center">
        <h3>Come hungry.</h3>
        <p className="mt-2 mb-4">Pickup from our doorstep, Tuesday to Sunday, 10 am to 7 pm.</p>
        <p className="m-0 text-sm opacity-75" style={{ fontFamily: "Gaegu, cursive" }}>
          Little Tin Bakehouse · Made with real butter, good cocoa &amp; patience
        </p>
      </footer>
    </div>
  );
}
