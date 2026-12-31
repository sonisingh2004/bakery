"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";

const celebrationCakes = [
  {
    name: "Fresh fruit cream cake",
    description: "Light sponge with seasonal fruit, from ₹800 a kilo",
    flavours: ["Vanilla", "Chocolate"],
  },
  {
    name: "Chocolate truffle cake",
    description: "Layers of ganache, from ₹1,100 a kilo",
    flavours: ["Dark chocolate", "Milk chocolate"],
  },
  {
    name: "Your own idea",
    description: "Send us a photo or a theme and we’ll quote a price",
    flavours: ["Vanilla", "Chocolate", "Discuss on WhatsApp"],
  },
] as const;

function earliestDate(daysAhead: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const categories = ["All", "Cakes", "Cookies & Rolls", "Bread"] as const;
type Category = (typeof categories)[number];

const bakes = [
  {
    name: "Banana walnut loaf",
    description: "Very ripe bananas, toasted walnuts. 500 g",
    price: 350,
    category: "Bread",
  },
  {
    name: "Chocolate fudge cake",
    description: "Dark, dense and unapologetic. Half kilo",
    price: 650,
    category: "Cakes",
  },
  {
    name: "Brown butter cookies",
    description: "Crisp edges, soft middles. Box of 6",
    price: 280,
    category: "Cookies & Rolls",
  },
  {
    name: "Cinnamon rolls",
    description: "Sticky, with cream cheese icing. Box of 4",
    price: 360,
    category: "Cookies & Rolls",
  },
  {
    name: "Garlic herb focaccia",
    description: "Olive oil, rosemary, flaky salt. One tray",
    price: 240,
    category: "Bread",
  },
] as const;

const photos = [
  {
    id: "cake",
    caption: "Chocolate cake (demo picture)",
    ariaLabel: "Drawing of a cake",
    bakeIndex: 1,
    svg: (
      <svg viewBox="0 0 200 150" role="img" aria-label="Drawing of a cake">
        <rect x="45" y="65" width="110" height="55" rx="6" fill="#6b3a26" />
        <rect x="45" y="58" width="110" height="18" rx="9" fill="#fff3dc" />
        <circle cx="100" cy="48" r="11" fill="#9e2f48" />
      </svg>
    ),
  },
  {
    id: "cookies",
    caption: "Brown butter cookies (demo picture)",
    ariaLabel: "Drawing of cookies",
    bakeIndex: 2,
    svg: (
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
    ),
  },
  {
    id: "loaf",
    caption: "Fresh loaf (demo picture)",
    ariaLabel: "Drawing of a bread loaf",
    bakeIndex: 0,
    svg: (
      <svg viewBox="0 0 200 150" role="img" aria-label="Drawing of a bread loaf">
        <path d="M40 115V75Q45 40 100 40T160 75v40z" fill="#c98a45" />
        <path d="M70 55l12 22M98 50l12 22M126 55l12 22" stroke="#fff3dc" strokeWidth="6" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

export default function BakeryOrder({
  children,
  story,
}: {
  children: ReactNode;
  story: ReactNode;
}) {
  const [quantities, setQuantities] = useState(() => bakes.map(() => 0));
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [cake, setCake] = useState<(typeof celebrationCakes)[number]>();
  const [size, setSize] = useState("");
  const [flavour, setFlavour] = useState("");
  const [cakeMessage, setCakeMessage] = useState("");
  const [minDate, setMinDate] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const leadTime = cake ? 3 : 1;

  useEffect(() => {
    if (activePhotoIndex === null && !showPreview) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActivePhotoIndex(null);
        setShowPreview(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhotoIndex, showPreview]);

  function selectCake(nextCake?: (typeof celebrationCakes)[number]) {
    setCake(nextCake);
    setSize("");
    setFlavour("");
    if (!nextCake) setCakeMessage("");
    setMinDate(earliestDate(nextCake ? 3 : 1));
    setShowPreview(false);
    setError("");
  }

  function changeQuantity(index: number, amount: number) {
    setQuantities((current) =>
      current.map((quantity, i) =>
        i === index ? Math.max(0, quantity + amount) : quantity,
      ),
    );
  }

  const lines = bakes.flatMap((bake, index) =>
    quantities[index] ? [`${quantities[index]} × ${bake.name}`] : [],
  );
  const total = bakes.reduce(
    (sum, bake, index) => sum + bake.price * quantities[index],
    0,
  );
  const hasOrder = lines.length > 0 || Boolean(cake);
  const orderSummary = [
    ...lines,
    ...(cake ? [`1 × ${cake.name}`] : []),
    ...(lines.length ? [`${cake ? "Weekly bakes subtotal" : "Total"}: ₹${total}`] : []),
    ...(cake ? ["Cake price to be confirmed on WhatsApp."] : []),
  ].join("\n");
  const message = [
    "Hi! I’d like to order:",
    orderSummary,
    ...(cake ? [`Cake size: ${size}`, `Cake flavour: ${flavour}`] : []),
    ...(cake && cakeMessage.trim() ? [`Cake message: ${cakeMessage.trim()}`] : []),
    `Name: ${name.trim()}`,
    `Day: ${date}`,
    ...(note.trim() ? [`Note: ${note.trim()}`] : []),
  ].join("\n");

  const visibleBakes = bakes
    .map((bake, index) => ({ ...bake, index }))
    .filter((bake) => activeCategory === "All" || bake.category === activeCategory);

  const activePhoto = activePhotoIndex !== null ? photos[activePhotoIndex] : null;
  const activePhotoBake = activePhoto ? bakes[activePhoto.bakeIndex] : null;

  function previewOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowPreview(false);
    if (!hasOrder) {
      setError("Choose a weekly bake or a celebration cake first.");
      return;
    }
    const earliest = earliestDate(leadTime);
    setMinDate(earliest);
    if (!name.trim() || !date || date < earliest || (cake && (!size || !flavour))) {
      setError(`Enter your name, choose a date at least ${leadTime === 1 ? "one day" : "three days"} ahead${cake ? ", and select a cake size and flavour" : ""}.`);
      return;
    }
    setError("");
    setCopied(false);
    setShowPreview(true);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <div className="mx-auto max-w-[920px] px-[22px]">
        {children}
        <section className="py-[54px]" id="menu">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="m-0">This week’s bakes</h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bakes by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`pill ${activeCategory === category ? "pill-active" : ""}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div id="list">
            {visibleBakes.map(({ name, description, price, index }) => (
              <div className="item flex items-center justify-between gap-[16px] py-[16px]" key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>{description}, ₹{price}</p>
                </div>
                <div className="qty flex items-center gap-[10px] whitespace-nowrap">
                  <button type="button" aria-label={`Remove one ${name}`} onClick={() => changeQuantity(index, -1)}>−</button>
                  <output id={`q${index}`}>{quantities[index]}</output>
                  <button type="button" aria-label={`Add one ${name}`} onClick={() => changeQuantity(index, 1)}>+</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="band py-[54px]" id="order">
        <div className="mx-auto max-w-[920px] px-[22px] two grid grid-cols-[1fr_1fr] gap-[44px]">
          <div>
            <h2>How ordering works</h2>
            <p>Pick your bakes, fill in the slip and send it to us on WhatsApp. We’ll reply to confirm the day, the total and how you’ll get it.</p>
            <p>Please order at least a day ahead, or three days for celebration cakes. Ask us about eggless versions and tell us about any allergies. Our kitchen handles wheat, dairy and nuts.</p>
          </div>
          <form className="slip" onSubmit={previewOrder} onChange={() => { setShowPreview(false); setError(""); }}>
            <h3>Your order slip</h3>
            <p className="whitespace-pre-line" id="lines" aria-live="polite">
              {hasOrder ? orderSummary : "Your slip is empty. Choose a weekly bake or a celebration cake."}
            </p>
            {cake && (
              <div className="border-b-2 border-dotted border-[var(--check)] pb-4">
                <button className="cursor-pointer underline underline-offset-4" type="button" onClick={() => selectCake()}>
                  Remove celebration cake
                </button>
                <div className="mt-3 rounded border-2 border-dotted border-[var(--check)] bg-[var(--butter)] p-3 text-sm">
                  <div className="font-bold text-[var(--jam)]">Cake preview</div>
                  <div className="mt-1 font-bold">{cake.name}</div>
                  <div className="mt-0.5">
                    {size || "Pick a size"} · {flavour || "Pick a flavour"}
                  </div>
                  <div
                    className="mt-2 rounded bg-[var(--bg)] px-3 py-2 text-center text-lg leading-tight"
                    style={{ fontFamily: "Gaegu, cursive" }}
                  >
                    {cakeMessage.trim() ? `“${cakeMessage.trim()}”` : "Your cake message appears here"}
                  </div>
                </div>
                <label htmlFor="cake-size">Cake size</label>
                <select id="cake-size" required value={size} onChange={(event) => setSize(event.target.value)}>
                  <option value="">Choose a size</option>
                  <option>500 g</option>
                  <option>1 kg</option>
                  <option>2 kg</option>
                  <option>Discuss on WhatsApp</option>
                </select>
                <label htmlFor="cake-flavour">Cake flavour</label>
                <select id="cake-flavour" required value={flavour} onChange={(event) => setFlavour(event.target.value)}>
                  <option value="">Choose a flavour</option>
                  {cake.flavours.map((option) => <option key={option}>{option}</option>)}
                </select>
                <label htmlFor="cake-message">What should we write on the cake?</label>
                <input id="cake-message" placeholder="Happy Birthday Pihu" value={cakeMessage} onChange={(event) => setCakeMessage(event.target.value)} />
              </div>
            )}
            <label htmlFor="name">Your name</label>
            <input id="name" required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
            <label htmlFor="date">Day you need it</label>
            <input
              id="date"
              type="date"
              required
              min={minDate || undefined}
              value={date}
              onFocus={() => setMinDate(earliestDate(leadTime))}
              onChange={(event) => setDate(event.target.value)}
              aria-describedby={cake ? "cake-lead-time" : undefined}
            />
            {cake && <small id="cake-lead-time">Choose a date at least three days ahead.</small>}
            <label htmlFor="msg">Anything we should know?</label>
            <textarea id="msg" rows={2} placeholder="Allergies, less sugar…" value={note} onChange={(event) => setNote(event.target.value)} />
            <p><button className="btn" type="submit">Preview WhatsApp message</button></p>
            {error && <p role="alert">{error}</p>}
          </form>
        </div>
      </section>
      <div className="mx-auto max-w-[920px] px-[22px]">
        {story}
        <section className="py-[54px]" id="cakes">
          <h2>Celebration cakes</h2>
          <p>For birthdays, anniversaries and the “we just felt like it” days. Order three days ahead.</p>
          {celebrationCakes.map((option) => (
            <div className="item flex flex-wrap items-center justify-between gap-[16px] py-[16px]" key={option.name}>
              <div>
                <h3>{option.name}</h3>
                <p>{option.description}</p>
              </div>
              <a
                className="btn"
                href="#order"
                aria-label={`Choose ${option.name}`}
                onClick={() => { if (cake !== option) selectCake(option); }}
              >
                {cake === option ? "View in slip" : "Choose cake"}
              </a>
            </div>
          ))}
        </section>
        <section className="py-[54px]" id="photos">
          <h2>From our kitchen</h2>
          <p className="mb-6 mt-0">Click any snapshot to inspect or add it to your order.</p>
          <div className="shots">
            {photos.map((photo, photoIdx) => (
              <button
                key={photo.id}
                type="button"
                className="shot text-left"
                onClick={() => setActivePhotoIndex(photoIdx)}
                aria-label={`Inspect ${photo.caption}`}
              >
                <figure className="m-0">
                  {photo.svg}
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              </button>
            ))}
          </div>
        </section>
      </div>
      {activePhoto && activePhotoBake && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="w-full max-w-md rounded bg-[var(--bg)] p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 id="photo-modal-title">{activePhotoBake.name}</h3>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Close photo details"
                className="cursor-pointer border-0 bg-transparent text-xl leading-none text-[var(--ink)]"
              >
                ×
              </button>
            </div>
            <div className="mb-4 rounded bg-[var(--leaf)] p-3">{activePhoto.svg}</div>
            <p className="mt-0 mb-4">{activePhotoBake.description}, ₹{activePhotoBake.price}</p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                className="btn"
                onClick={() => changeQuantity(activePhoto.bakeIndex, 1)}
              >
                {quantities[activePhoto.bakeIndex] > 0
                  ? `Add another (${quantities[activePhoto.bakeIndex]} in slip)`
                  : "Add to order"}
              </button>
              {quantities[activePhoto.bakeIndex] > 0 && (
                <a
                  href="#order"
                  className="underline underline-offset-4"
                  onClick={() => setActivePhotoIndex(null)}
                >
                  View order slip
                </a>
              )}
            </div>
          </div>
        </div>
      )}
      {showPreview && hasOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-preview-title"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[var(--bg)] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cloth !h-8 opacity-90" aria-hidden="true" />
            <div className="px-6 pb-6 pt-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--butter)] text-[var(--jam)] shadow-sm"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3c1.2 1.2 1.5 2.5.5 3.8C11.5 8 12 9 12 9" />
                      <path d="M5 13h14l-1.2 6.2a2 2 0 0 1-2 1.6H8.2a2 2 0 0 1-2-1.6L5 13Z" />
                      <path d="M4 13c0-2.2 3.6-4 8-4s8 1.8 8 4" />
                    </svg>
                  </div>
                  <div>
                    <p
                      className="m-0 text-lg leading-none text-[var(--jam)]"
                      style={{ fontFamily: "Gaegu, cursive" }}
                    >
                      Little Tin Bakehouse · Order Ticket
                    </p>
                    <h3 id="whatsapp-preview-title" className="mt-1">
                      Ready for the oven
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreview(false)}
                  aria-label="Close WhatsApp preview"
                  className="cursor-pointer rounded-full border-0 bg-transparent px-2 py-1 text-2xl leading-none text-[var(--ink)] opacity-75 transition hover:opacity-100"
                >
                  ×
                </button>
              </div>

              <div
                className="relative my-5 -rotate-[0.6deg] rounded-xl bg-[var(--butter)] p-5 shadow-[4px_7px_0_var(--check)]"
                style={{
                  backgroundImage: "radial-gradient(var(--check) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-[var(--leaf)] opacity-90"
                />
                <p
                  className="m-0 mb-3 border-b-2 border-dotted border-[var(--check)] pb-2 text-lg leading-tight text-[var(--jam)]"
                  style={{ fontFamily: "Gaegu, cursive" }}
                >
                  Baked fresh for {name.trim()} · {date}
                </p>
                <p className="m-0 whitespace-pre-wrap [overflow-wrap:anywhere] text-[0.98rem] leading-relaxed text-[var(--ink)]">
                  {message}
                </p>
              </div>

              <p className="mt-0 mb-5 text-sm opacity-80">
                This opens WhatsApp with your order slip ready — just pick our chat and hit send.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  className="btn"
                  href={`https://wa.me/?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener"
                >
                  Open in WhatsApp
                </a>
                <button
                  type="button"
                  className="pill"
                  onClick={copyMessage}
                >
                  {copied ? "Copied!" : "Copy message"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
