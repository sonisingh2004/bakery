import BakeryOrder from "./bakery-order";

export default function Home() {
  return (
    <>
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
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 pt-[20px]"
        >
          <b className="whitespace-nowrap">Little Tin Bakehouse</b>
          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2">
            <a className="whitespace-nowrap" href="#menu">This week’s bakes</a>
            <a className="whitespace-nowrap" href="#story">Our story</a>
            <a className="whitespace-nowrap" href="#cakes">Celebration cakes</a>
            <a className="whitespace-nowrap" href="#photos">Photos</a>
            <a className="whitespace-nowrap" href="#reviews">Reviews</a>
            <a className="whitespace-nowrap" href="#faq">Questions</a>
            <a className="whitespace-nowrap" href="#order">Order</a>
          </div>
        </nav>
        <header>
          <div>
            <p className="mt-0 mb-2 font-bold text-[var(--jam)]">Bakery Website Demo</p>
            <h1>Baked at home, the slow way.</h1>
            <p className="mt-4 mb-6">Small batches of cakes, cookies and bread from one busy kitchen. Tell us a day ahead and yours comes out of the oven that morning.</p>
            <a className="btn" href="#menu">Choose your bakes</a>
          </div>
          <div className="note">Today the house smells of cinnamon.<br />Fair warning: the first tray of cookies never survives the family.</div>
        </header>
      </BakeryOrder>
      <div className="mx-auto max-w-[920px] px-[22px]">
        <section className="py-[54px]" id="photos">
          <h2>From our kitchen</h2>
          <div className="shots">
            <figure className="shot">
              <svg viewBox="0 0 200 150" role="img" aria-label="Drawing of a cake">
                <rect x="45" y="65" width="110" height="55" rx="6" fill="#6b3a26" />
                <rect x="45" y="58" width="110" height="18" rx="9" fill="#fff3dc" />
                <circle cx="100" cy="48" r="11" fill="#9e2f48" />
              </svg>
              <figcaption>Chocolate cake (demo picture)</figcaption>
            </figure>
            <figure className="shot">
              <svg viewBox="0 0 200 150" role="img" aria-label="Drawing of cookies">
                <g fill="#c98a45">
                  <circle cx="75" cy="70" r="38" />
                  <circle cx="128" cy="92" r="38" />
                </g>
                <g fill="#43261b">
                  <circle cx="62" cy="60" r="6" />
                  <circle cx="88" cy="76" r="6" />
                  <circle cx="120" cy="82" r="6" />
                  <circle cx="142" cy="102" r="6" />
                </g>
              </svg>
              <figcaption>Brown butter cookies (demo picture)</figcaption>
            </figure>
            <figure className="shot">
              <svg viewBox="0 0 200 150" role="img" aria-label="Drawing of a bread loaf">
                <path d="M40 115V75Q45 40 100 40T160 75v40z" fill="#c98a45" />
                <path d="M70 55l12 22M98 50l12 22M126 55l12 22" stroke="#fff3dc" strokeWidth="6" strokeLinecap="round" />
              </svg>
              <figcaption>Fresh loaf (demo picture)</figcaption>
            </figure>
          </div>
        </section>
        <section className="py-[54px]" id="reviews">
          <h2>Kind words</h2>
          <p>These are sample reviews to show the layout. Real customer words will go here.</p>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <div>
              <p>“The cake was soft, not too sweet, and gone in ten minutes.”</p>
              <b>Sample review 1</b>
            </div>
          </div>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <div>
              <p>“Cookies tasted like someone’s mum made them.”</p>
              <b>Sample review 2</b>
            </div>
          </div>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <div>
              <p>“Ordered a birthday cake and it looked just how we asked.”</p>
              <b>Sample review 3</b>
            </div>
          </div>
        </section>
        <section className="py-[54px]" id="faq">
          <h2>Common questions</h2>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <details>
              <summary>
                <b>Do you make eggless cakes?</b>
              </summary>
              <p>Yes, ask for eggless when you order.</p>
            </details>
          </div>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <details>
              <summary>
                <b>Do you deliver?</b>
              </summary>
              <p>Pickup is free. Ask us on WhatsApp about delivery to your area.</p>
            </details>
          </div>
          <div className="item flex items-center justify-between gap-[16px] py-[16px]">
            <details>
              <summary>
                <b>How should I store my bakes?</b>
              </summary>
              <p>Keep cream cakes in the fridge. Cookies stay crisp in an airtight tin.</p>
            </details>
          </div>
        </section>
      </div>
      <footer className="mx-auto max-w-[920px] px-[22px] text-center">
        <h3>Come hungry.</h3>
        <p>Pickup from our doorstep, Tuesday to Sunday, 10 am to 7 pm.</p>
      </footer>
    </>
  );
}
