"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import BakeryCalendar from "./bakery-calendar";

function subscribePrefersDark(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const celebrationCakes = [
  {
    name: "Fresh fruit cream cake",
    description: "Light sponge with seasonal fruit, from ₹800 a kilo",
    flavours: ["Vanilla", "Chocolate"],
    icon: (
      <svg viewBox="0 0 80 64" className="h-14 w-16" fill="none" aria-hidden="true">
        <rect x="14" y="30" width="52" height="24" rx="6" fill="var(--butter)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M14 36c6 5 12 5 18 0s12 5 18 0 12 5 16 0" stroke="var(--jam)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="21" r="6" fill="var(--jam)" />
        <path d="M40 15c2-4 6-5 8-4" stroke="var(--leaf)" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Chocolate truffle cake",
    description: "Layers of ganache, from ₹1,100 a kilo",
    flavours: ["Dark chocolate", "Milk chocolate"],
    icon: (
      <svg viewBox="0 0 80 64" className="h-14 w-16" fill="none" aria-hidden="true">
        <rect x="18" y="20" width="44" height="14" rx="5" fill="#6b3a26" stroke="var(--ink)" strokeWidth="2.2" />
        <rect x="12" y="34" width="56" height="20" rx="6" fill="#4f291a" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M22 20c4 5 8 5 12 0s8 5 12 0 8 5 12 0" stroke="var(--butter)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="40" cy="13" r="4" fill="var(--jam)" />
      </svg>
    ),
  },
  {
    name: "Your own idea",
    description: "Send us a photo or a theme and we’ll quote a price",
    flavours: ["Vanilla", "Chocolate", "Discuss on WhatsApp"],
    icon: (
      <svg viewBox="0 0 80 64" className="h-14 w-16" fill="none" aria-hidden="true">
        <rect x="16" y="28" width="48" height="24" rx="6" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="2.2" />
        <path d="M40 10v18" stroke="var(--jam)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M25 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="var(--butter)" />
        <path d="M56 15l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5 1.5-3.5Z" fill="var(--jam)" />
      </svg>
    ),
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
  const [showPreview, setShowPreview] = useState(false);
  const [cakeDraft, setCakeDraft] = useState<{
    option: (typeof celebrationCakes)[number];
    size: string;
    flavour: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  const isSystemDark = useSyncExternalStore(
    subscribePrefersDark,
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
  const activeTheme = theme ?? (isSystemDark ? "dark" : "light");
  const [error, setError] = useState("");
  const [cakeModalError, setCakeModalError] = useState("");
  const leadTime = cake ? 3 : 1;

  function selectTheme(next: "light" | "dark") {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
  }

  useEffect(() => {
    if (activePhotoIndex === null && !showPreview && !cakeDraft) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActivePhotoIndex(null);
        setShowPreview(false);
        setCakeDraft(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhotoIndex, showPreview, cakeDraft]);

  function openCakeModal(option: (typeof celebrationCakes)[number]) {
    const isCurrent = cake === option;
    setCakeModalError("");
    setCakeDraft({
      option,
      size: isCurrent ? size : "",
      flavour: isCurrent ? flavour : "",
      message: isCurrent ? cakeMessage : "",
    });
  }

  function clearCake() {
    setCake(undefined);
    setSize("");
    setFlavour("");
    setCakeMessage("");
    setShowPreview(false);
    setError("");
    setCakeModalError("");
  }

  function saveCakeFromModal() {
    if (!cakeDraft) return;
    if (!cakeDraft.size || !cakeDraft.flavour) {
      setCakeModalError("Please pick both a size and a flavour for your cake.");
      return;
    }
    setCake(cakeDraft.option);
    setSize(cakeDraft.size);
    setFlavour(cakeDraft.flavour);
    setCakeMessage(cakeDraft.message);
    setShowPreview(false);
    setError("");
    setCakeModalError("");
    setCakeDraft(null);
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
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

  const itemCount = quantities.reduce((sum, q) => sum + q, 0) + (cake ? 1 : 0);

  return (
    <>
      <div className="mx-auto max-w-[920px] px-[22px]">
        {children}
      </div>
      <section className="recipe-board py-[54px]" id="menu" data-reveal="">
        <div
          aria-hidden="true"
          className="gingham-corner pointer-events-none absolute -top-8 -right-8 h-36 w-36 rotate-12 rounded-bl-[56px] opacity-85 sm:h-48 sm:w-48"
        />
        <div
          aria-hidden="true"
          className="gingham-corner pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 -rotate-12 rounded-tr-[52px] opacity-80 sm:h-44 sm:w-44"
        />
        <div className="relative z-10 mx-auto max-w-[920px] px-[22px]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-1.5 flex items-center gap-2">
                <svg width="54" height="16" viewBox="0 0 54 16" fill="none" aria-hidden="true">
                  <path d="M1 2h52" stroke="var(--mocha)" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M4 2l5 11 5-11Z" fill="var(--butter)" />
                  <path d="M16 2l5 11 5-11Z" fill="var(--jam)" opacity="0.75" />
                  <path d="M28 2l5 11 5-11Z" fill="var(--leaf)" />
                  <path d="M40 2l5 11 5-11Z" fill="var(--caramel)" />
                </svg>
                <p
                  className="m-0 text-lg leading-none text-[var(--jam)]"
                  style={{ fontFamily: "Gaegu, cursive" }}
                >
                  Baked fresh in small batches
                </p>
              </div>
              <h2 className="mt-1 mb-0">This week’s bakes</h2>
            </div>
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
              <div className="item flex items-center justify-between gap-[16px] py-[16px] last:border-b-0" key={name}>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3>{name}</h3>
                    {quantities[index] > 0 && (
                      <span className="rounded-full bg-[var(--butter)] px-2.5 py-0.5 text-xs font-bold text-[var(--jam)]">
                        {quantities[index]} in slip
                      </span>
                    )}
                  </div>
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
        </div>
      </section>

      <section className="band-cakes-boho pt-[96px] pb-[72px] sm:pt-[112px]" id="cakes" data-reveal="">
        {/* Melting cream icing drip (top-left) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 140"
          className="pointer-events-none absolute top-0 left-0 w-[210px] sm:w-[270px]"
          fill="none"
        >
          <path
            d="M0 0h420c-14 0-22 18-22 32 0 12-10 18-16 18s-14-8-14-20c0-10-10-14-16-14s-14 12-14 34c0 16-8 24-15 24s-14-10-14-26c0-18-12-22-18-22s-14 14-14 44c0 18-9 26-16 26s-15-12-15-34c0-20-11-26-19-26s-16 16-16 52c0 16-8 24-15 24s-14-12-14-36c0-24-12-30-20-30s-16 18-16 58c0 16-8 24-16 24s-15-12-15-40c0-24-11-30-19-30s-15 16-15 48c0 14-8 22-16 22S48 86 48 64c0-16-10-20-18-20S12 58 12 88c0 14-5 22-12 24V0Z"
            fill="#fdf6e9"
          />
          <path d="M108 58v26M180 46v32M260 36v22" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
        </svg>

        {/* Boho organic curves & caramel blobs (bottom-right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 180"
          className="pointer-events-none absolute right-0 bottom-0 w-[260px] opacity-85 sm:w-[360px]"
          fill="none"
        >
          <path
            d="M120 180c20-58 68-92 128-76 42 11 72-18 112-44v120H120Z"
            fill="var(--caramel)"
            opacity="0.38"
          />
          <path
            d="M30 120c45-28 88 22 140-6s92-48 150-16"
            stroke="#fdf6e9"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.32"
          />
          <path
            d="M60 142c42-22 80 18 128-6s86-42 138-14"
            stroke="var(--butter)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[920px] px-[22px]">
          <div className="mb-7">
            <p
              className="m-0 text-xl leading-none text-[#f7dc8c]"
              style={{ fontFamily: "Gaegu, cursive" }}
            >
              Order three days ahead
            </p>
            <h2 className="mt-1 mb-2 text-[#fdf6e9]">Celebration cakes</h2>
            <p className="m-0 text-[#fdf6e9]/85">For birthdays, anniversaries and the “we just felt like it” days.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {celebrationCakes.map((option) => (
              <div className="cake-card flex flex-col justify-between gap-5 p-5" key={option.name}>
                <div>
                  <div className="mb-3 inline-flex rounded-2xl bg-[var(--butter)] p-2.5">
                    {option.icon}
                  </div>
                  <h3>{option.name}</h3>
                  <p className="mt-2 mb-0 text-[0.95rem] opacity-90">{option.description}</p>
                </div>
                <button
                  type="button"
                  className="btn w-full text-center"
                  aria-label={`Choose ${option.name}`}
                  onClick={() => openCakeModal(option)}
                >
                  {cake === option ? "Edit cake" : "Choose cake"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band py-[64px]" id="order" data-reveal="">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[130px] w-full opacity-35"
          fill="none"
        >
          <path
            d="M0 180V115c150-55 310-35 470 10s320 45 480-15c105-40 185-42 250-18v88H0Z"
            fill="var(--bg)"
            opacity="0.45"
          />
          <path
            d="M0 132c160-48 330-24 500 18s340 38 510-16c75-24 135-26 190-12"
            stroke="var(--butter)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="relative z-10 mx-auto max-w-[920px] px-[22px] two grid grid-cols-[1fr_1fr] items-start gap-[44px]">
          <div>
            <p
              className="m-0 text-xl leading-none text-[var(--jam)]"
              style={{ fontFamily: "Gaegu, cursive" }}
            >
              Simple &amp; personal
            </p>
            <h2 className="mt-1 mb-5">How ordering works</h2>
            <ol className="m-0 list-none space-y-4 p-0">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--butter)] text-sm font-bold text-[var(--jam)]">
                  1
                </span>
                <div>
                  <strong className="block">Pick your bakes</strong>
                  <span className="text-[0.95rem] opacity-90">Choose weekly bakes or customize a celebration cake.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--butter)] text-sm font-bold text-[var(--jam)]">
                  2
                </span>
                <div>
                  <strong className="block">Fill in the slip</strong>
                  <span className="text-[0.95rem] opacity-90">Add your name, pickup day, and any allergies or notes.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--butter)] text-sm font-bold text-[var(--jam)]">
                  3
                </span>
                <div>
                  <strong className="block">Confirm on WhatsApp</strong>
                  <span className="text-[0.95rem] opacity-90">We’ll reply to confirm the day, total, and pickup details.</span>
                </div>
              </li>
            </ol>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-[var(--bg)]/80 px-3 py-1">Eggless on request</span>
              <span className="rounded-full bg-[var(--bg)]/80 px-3 py-1">1–3 days ahead</span>
              <span className="rounded-full bg-[var(--bg)]/80 px-3 py-1">Wheat, dairy &amp; nuts kitchen</span>
            </div>
          </div>
          <form className="slip" onSubmit={previewOrder} onChange={() => { setShowPreview(false); setError(""); }}>
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-[var(--butter)] opacity-90 shadow-sm"
            />
            <p
              className="m-0 text-base leading-none text-[var(--jam)]"
              style={{ fontFamily: "Gaegu, cursive" }}
            >
              Little Tin Bakehouse · Order Pad
            </p>
            <h3 className="mt-1">Your order slip</h3>
            <p className="whitespace-pre-line" id="lines" aria-live="polite">
              {hasOrder ? orderSummary : "Your slip is empty. Choose a weekly bake or a celebration cake."}
            </p>
            {cake && (
              <div className="border-0 border-b-2 border-dotted border-[var(--check)] pb-4">
                <div className="rounded-lg bg-[var(--butter)] p-3 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-[var(--jam)]">{cake.name}</div>
                      <div className="mt-0.5 text-xs opacity-90">
                        {size || "Size not chosen"} · {flavour || "Flavour not chosen"}
                      </div>
                      {cakeMessage.trim() && (
                        <div className="mt-1 text-base leading-tight" style={{ fontFamily: "Gaegu, cursive" }}>
                          “{cakeMessage.trim()}”
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs">
                    <button
                      type="button"
                      className="cursor-pointer border-0 bg-transparent p-0 font-bold text-[var(--jam)] underline underline-offset-4"
                      onClick={() => openCakeModal(cake)}
                    >
                      Edit cake details
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer border-0 bg-transparent p-0 text-[var(--ink)] underline underline-offset-4 opacity-80"
                      onClick={clearCake}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            )}
            <label htmlFor="name">Your name</label>
            <input id="name" required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
            <label htmlFor="date">Day you need it</label>
            <BakeryCalendar
              id="date"
              value={date}
              leadTime={leadTime}
              onChange={(nextIso) => {
                setDate(nextIso);
                setShowPreview(false);
                setError("");
              }}
              describedBy={cake ? "cake-lead-time" : undefined}
            />
            {cake && <small id="cake-lead-time">Choose a date at least three days ahead.</small>}
            <label htmlFor="msg">Anything we should know?</label>
            <textarea id="msg" rows={2} placeholder="Allergies, less sugar…" value={note} onChange={(event) => setNote(event.target.value)} />
            <p><button className="btn" type="submit">Preview WhatsApp message</button></p>
            {error && <p role="alert">{error}</p>}
          </form>
        </div>
      </section>
      <div className="cafe-lights-band pt-10">
        {/* Draped fairy string lights & soft leaf shadow */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 170"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 h-[120px] w-full sm:h-[150px]"
          fill="none"
        >
          <defs>
            <radialGradient id="bulb-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff4cc" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#ffd36e" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffd36e" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Swooping cords */}
          <path
            d="M-10 18C180 78 360 88 530 34c22-7 34-26 16-30-18-4-22 18 4 30 160 72 390 74 660-14"
            stroke="var(--ink)"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          <path
            d="M-10 46C240 12 460 104 710 68s310-58 500-20"
            stroke="var(--ink)"
            strokeOpacity="0.25"
            strokeWidth="1.6"
          />
          {/* Glowing bulbs */}
          {[
            { cx: 120, cy: 52, delay: "0s" },
            { cx: 265, cy: 70, delay: "0.9s" },
            { cx: 410, cy: 62, delay: "1.7s" },
            { cx: 640, cy: 62, delay: "0.4s" },
            { cx: 795, cy: 72, delay: "1.3s" },
            { cx: 955, cy: 56, delay: "2.1s" },
            { cx: 1100, cy: 36, delay: "0.7s" },
          ].map((bulb, i) => (
            <g key={i} className="bulb-glow" style={{ animationDelay: bulb.delay }}>
              <circle cx={bulb.cx} cy={bulb.cy + 10} r="24" fill="url(#bulb-halo)" />
              <rect x={bulb.cx - 2.5} y={bulb.cy - 2} width="5" height="5" rx="1" fill="var(--ink)" fillOpacity="0.55" />
              <circle cx={bulb.cx} cy={bulb.cy + 8} r="5.5" fill="#ffe9a6" />
              <circle cx={bulb.cx} cy={bulb.cy + 8} r="2.6" fill="#fffdf5" />
            </g>
          ))}
        </svg>

        {/* Soft leaf-branch shadow (top-right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 180"
          className="pointer-events-none absolute -top-2 right-0 w-[160px] opacity-[0.1] sm:w-[220px]"
          fill="currentColor"
        >
          <path d="M220 0c-36 32-72 68-115 95" stroke="currentColor" strokeWidth="4" fill="none" />
          <ellipse cx="178" cy="24" rx="18" ry="8" transform="rotate(-25 178 24)" />
          <ellipse cx="152" cy="48" rx="20" ry="9" transform="rotate(15 152 48)" />
          <ellipse cx="195" cy="54" rx="16" ry="7" transform="rotate(35 195 54)" />
          <ellipse cx="122" cy="70" rx="18" ry="8" transform="rotate(-20 122 70)" />
          <ellipse cx="156" cy="88" rx="16" ry="7" transform="rotate(25 156 88)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[920px] px-[22px]">
          {story}
          <section className="py-[54px]" id="photos" data-reveal="">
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
      </div>
      {activePhoto && activePhotoBake && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
        >
          <div
            className="w-full max-w-md rounded bg-[var(--bg)] p-6 shadow-xl"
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
      {cakeDraft && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cake-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-[var(--bg)] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <div className="cloth !h-8 opacity-90" aria-hidden="true" />
            <div className="px-6 pb-6 pt-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="m-0 text-lg leading-none text-[var(--jam)]"
                    style={{ fontFamily: "Gaegu, cursive" }}
                  >
                    Custom celebration cake
                  </p>
                  <h3 id="cake-modal-title" className="mt-1">
                    {cakeDraft.option.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCakeDraft(null)}
                  aria-label="Close cake customizer"
                  className="cursor-pointer rounded-full border-0 bg-transparent px-2 py-1 text-2xl leading-none text-[var(--ink)] opacity-75 transition hover:opacity-100"
                >
                  ×
                </button>
              </div>

              <div
                className="relative my-4 -rotate-[0.6deg] rounded-xl bg-[var(--butter)] p-4 shadow-[3px_6px_0_var(--check)]"
                style={{
                  backgroundImage: "radial-gradient(var(--check) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-sm bg-[var(--leaf)] opacity-90"
                />
                <div className="text-xs font-bold text-[var(--jam)]">Live cake card</div>
                <div className="mt-0.5 text-sm font-bold">
                  {cakeDraft.size || "Pick a size"} · {cakeDraft.flavour || "Pick a flavour"}
                </div>
                <div
                  className="mt-2 rounded-lg bg-[var(--bg)] px-3 py-2 text-center text-lg leading-tight"
                  style={{ fontFamily: "Gaegu, cursive" }}
                >
                  {cakeDraft.message.trim() ? `“${cakeDraft.message.trim()}”` : "Your cake message appears here"}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="block text-sm font-bold">Cake size</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["500 g", "1 kg", "2 kg", "Discuss on WhatsApp"].map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={cakeDraft.size === option}
                        onClick={() => { setCakeDraft({ ...cakeDraft, size: option }); setCakeModalError(""); }}
                        className={`pill text-xs ${cakeDraft.size === option ? "pill-active" : ""}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-bold">Cake flavour</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {cakeDraft.option.flavours.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={cakeDraft.flavour === option}
                        onClick={() => { setCakeDraft({ ...cakeDraft, flavour: option }); setCakeModalError(""); }}
                        className={`pill text-xs ${cakeDraft.flavour === option ? "pill-active" : ""}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-cake-message" className="mt-0 text-sm">
                    What should we write on the cake?
                  </label>
                  <input
                    id="modal-cake-message"
                    placeholder="Happy Birthday Pihu"
                    value={cakeDraft.message}
                    onChange={(event) => setCakeDraft({ ...cakeDraft, message: event.target.value })}
                  />
                </div>
              </div>

              {cakeModalError && (
                <p role="alert" className="mt-3 mb-0 text-sm font-bold text-[var(--jam)]">
                  {cakeModalError}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button type="button" className="btn" onClick={saveCakeFromModal}>
                  Save to order slip
                </button>
                {cake === cakeDraft.option && (
                  <button
                    type="button"
                    className="cursor-pointer border-0 bg-transparent p-0 text-sm underline underline-offset-4 opacity-80"
                    onClick={() => { clearCake(); setCakeDraft(null); }}
                  >
                    Remove cake
                  </button>
                )}
              </div>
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
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[var(--bg)] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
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
      <div
        role="group"
        aria-label="Color theme"
        className="fixed bottom-5 left-16 z-40 inline-flex items-center gap-1 rounded-full border border-[var(--check)] bg-[var(--butter)] p-1 shadow-[2px_3px_0_var(--check)]"
      >
        <button
          type="button"
          onClick={() => selectTheme("light")}
          aria-pressed={activeTheme === "light"}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 px-3 py-1 text-xs font-bold transition ${
            activeTheme === "light"
              ? "bg-[var(--jam)] text-[var(--bg)]"
              : "bg-transparent text-[var(--ink)] opacity-80 hover:opacity-100"
          }`}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
          Cream
        </button>
        <button
          type="button"
          onClick={() => selectTheme("dark")}
          aria-pressed={activeTheme === "dark"}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 px-3 py-1 text-xs font-bold transition ${
            activeTheme === "dark"
              ? "bg-[var(--jam)] text-[var(--bg)]"
              : "bg-transparent text-[var(--ink)] opacity-80 hover:opacity-100"
          }`}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 14.5A8 8 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z" />
          </svg>
          Cocoa
        </button>
      </div>
      {hasOrder && !showPreview && activePhotoIndex === null && (
        <a
          href="#order"
          className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-[var(--jam)] px-4 py-2.5 text-sm font-bold text-[var(--bg)] no-underline shadow-[0_10px_25px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5"
        >
          <span>🧺 {itemCount} {itemCount === 1 ? "item" : "items"}</span>
          {total > 0 && <span>· ₹{total}</span>}
          <span aria-hidden="true">→</span>
        </a>
      )}
    </>
  );
}
