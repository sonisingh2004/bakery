"use client";

import Image from "next/image";
import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import BakeryCalendar, {
  earliestOpenIso,
  formatReadableDate,
  isClosedBakeryDay,
} from "./bakery-calendar";
import {
  BAKERY_CONFIG,
  CATEGORIES,
  DEMO_CELEBRATION_CAKES,
  DEMO_WEEKLY_BAKES,
  EGG_PREFERENCES,
  calculateCakeUnitPrice,
  type CakeWeightOption,
  type Category,
  type EggPreference,
  type WeeklyBakeItem,
} from "./bakery-config";

interface CustomCakeOrder {
  id: string;
  name: string;
  basePricePerKg: number | null;
  flavours: readonly string[];
  weights: readonly CakeWeightOption[];
  leadTimeDays: number;
  image: string;
  flavour: string;
  weight: string;
  preference: EggPreference;
  quantity: number;
  cakeMessage: string;
  instructions: string;
  referenceImageName: string;
  referenceImageUrl: string;
  unitPrice: number | null;
}

interface GalleryPhoto {
  id: string;
  caption: string;
  image: string;
  bakeIndex: number;
}

const galleryPhotos: readonly GalleryPhoto[] = [
  {
    id: "cake",
    caption: "Chocolate fudge cake",
    image: "/images/chocolate-fudge-cake.jpg",
    bakeIndex: 1,
  },
  {
    id: "cookies",
    caption: "Brown butter cookies",
    image: "/images/brown-butter-cookies.jpg",
    bakeIndex: 2,
  },
  {
    id: "loaf",
    caption: "Banana walnut loaf",
    image: "/images/banana-walnut-loaf.jpg",
    bakeIndex: 0,
  },
];

export default function BakeryOrder({
  children,
  story,
}: {
  children: ReactNode;
  story: ReactNode;
}) {
  const [quantities, setQuantities] = useState(() => DEMO_WEEKLY_BAKES.map(() => 0));
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activePreviewIndex, setActivePreviewIndex] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [customCake, setCustomCake] = useState<CustomCakeOrder | null>(null);
  const [cakeDraft, setCakeDraft] = useState<CustomCakeOrder | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [cakeModalError, setCakeModalError] = useState("");

  const leadTime = customCake ? customCake.leadTimeDays : 1;

  useEffect(() => {
    if (activePreviewIndex === null && !showPreview && !cakeDraft) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActivePreviewIndex(null);
        setShowPreview(false);
        setCakeDraft(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePreviewIndex, showPreview, cakeDraft]);

  function openCelebrationCakeModal(option: (typeof DEMO_CELEBRATION_CAKES)[number]) {
    const isCurrent = customCake?.id === option.id;
    setCakeModalError("");
    setCakeDraft({
      id: option.id,
      name: option.name,
      basePricePerKg: option.basePricePerKg,
      flavours: option.flavours,
      weights: option.weights,
      leadTimeDays: option.leadTimeDays,
      image: option.image,
      flavour: isCurrent ? customCake.flavour : option.flavours[0],
      weight: isCurrent ? customCake.weight : "1 kg",
      preference: isCurrent ? customCake.preference : "Eggless",
      quantity: isCurrent ? customCake.quantity : 1,
      cakeMessage: isCurrent ? customCake.cakeMessage : "",
      instructions: isCurrent ? customCake.instructions : "",
      referenceImageName: isCurrent ? customCake.referenceImageName : "",
      referenceImageUrl: isCurrent ? customCake.referenceImageUrl : "",
      unitPrice: isCurrent
        ? customCake.unitPrice
        : calculateCakeUnitPrice(option.basePricePerKg, option.weights, "1 kg"),
    });
  }

  function openWeeklyCakeModal(bake: WeeklyBakeItem) {
    const isCurrent = customCake?.id === bake.id;
    const flavours = bake.customFlavours ?? ["Chocolate", "Dark chocolate"];
    const weights: readonly CakeWeightOption[] = [
      { label: "500 g", multiplier: 0.6 },
      { label: "1 kg", multiplier: 1 },
      { label: "2 kg", multiplier: 1.9 },
    ];
    const basePerKg = bake.customBasePricePerKg ?? bake.price;
    setCakeModalError("");
    setCakeDraft({
      id: bake.id,
      name: bake.name,
      basePricePerKg: basePerKg,
      flavours,
      weights,
      leadTimeDays: bake.leadTimeDays,
      image: bake.image,
      flavour: isCurrent ? customCake.flavour : flavours[0],
      weight: isCurrent ? customCake.weight : "1 kg",
      preference: isCurrent ? customCake.preference : "Eggless",
      quantity: isCurrent ? customCake.quantity : 1,
      cakeMessage: isCurrent ? customCake.cakeMessage : "",
      instructions: isCurrent ? customCake.instructions : "",
      referenceImageName: isCurrent ? customCake.referenceImageName : "",
      referenceImageUrl: isCurrent ? customCake.referenceImageUrl : "",
      unitPrice: isCurrent
        ? customCake.unitPrice
        : calculateCakeUnitPrice(basePerKg, weights, "1 kg"),
    });
  }

  function clearCake() {
    setCustomCake(null);
    setShowPreview(false);
    setError("");
    setCakeModalError("");
  }

  function handleDraftReferenceImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !cakeDraft) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCakeDraft((prev) =>
          prev
            ? {
                ...prev,
                referenceImageName: file.name,
                referenceImageUrl: reader.result as string,
              }
            : null,
        );
      }
    };
    reader.readAsDataURL(file);
  }

  function saveCakeFromModal() {
    if (!cakeDraft) return;
    if (!cakeDraft.weight || !cakeDraft.flavour) {
      setCakeModalError("Please pick both a weight and a flavour for your cake.");
      return;
    }
    if (date) {
      const earliestForCake = earliestOpenIso(cakeDraft.leadTimeDays);
      if (date < earliestForCake || isClosedBakeryDay(date)) {
        setDate("");
      }
    }
    const unitPrice = calculateCakeUnitPrice(
      cakeDraft.basePricePerKg,
      cakeDraft.weights,
      cakeDraft.weight,
    );
    setCustomCake({ ...cakeDraft, unitPrice });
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

  const weeklyLines = DEMO_WEEKLY_BAKES.flatMap((bake, index) =>
    quantities[index]
      ? [`${quantities[index]} × ${bake.name} (₹${bake.price * quantities[index]})`]
      : [],
  );
  const weeklyTotal = DEMO_WEEKLY_BAKES.reduce(
    (sum, bake, index) => sum + bake.price * quantities[index],
    0,
  );
  const customCakeTotal =
    customCake && customCake.unitPrice !== null
      ? customCake.unitPrice * customCake.quantity
      : 0;
  const total = weeklyTotal + customCakeTotal;
  const hasUnpricedCustomCake = customCake !== null && customCake.unitPrice === null;
  const hasOrder = weeklyLines.length > 0 || Boolean(customCake);

  const orderSummary = [
    ...weeklyLines,
    ...(customCake
      ? [
          `${customCake.quantity} × ${customCake.name} (${customCake.weight}, ${customCake.flavour}, ${customCake.preference})${
            customCake.unitPrice !== null
              ? ` — ₹${customCake.unitPrice * customCake.quantity}`
              : " — Price on WhatsApp"
          }`,
        ]
      : []),
    ...(total > 0
      ? [
          `${hasUnpricedCustomCake ? "Estimated subtotal" : "Total"}: ₹${total}${
            hasUnpricedCustomCake ? " (+ custom cake quote)" : ""
          }`,
        ]
      : hasUnpricedCustomCake
        ? ["Cake price to be confirmed on WhatsApp."]
        : []),
  ].join("\n");

  const readablePickupDate = date ? formatReadableDate(date) : "";
  const combinedInstructions = [
    customCake?.instructions.trim(),
    note.trim(),
  ]
    .filter(Boolean)
    .join(" | ");

  const message = [
    "🎂 New Bakery Order Request",
    "",
    `Customer Name: ${name.trim()}`,
    ...(customCake
      ? [
          `Product: ${customCake.name}`,
          `Flavour: ${customCake.flavour}`,
          `Weight: ${customCake.weight}`,
          `Preference: ${customCake.preference}`,
          `Quantity: ${customCake.quantity}`,
          ...(customCake.cakeMessage.trim()
            ? [`Cake Message: ${customCake.cakeMessage.trim()}`]
            : []),
        ]
      : []),
    ...(weeklyLines.length > 0
      ? [
          customCake ? "Additional Bakes:" : "Products:",
          ...weeklyLines,
        ]
      : []),
    `Pickup Date: ${readablePickupDate}`,
    ...(combinedInstructions ? [`Special Instructions: ${combinedInstructions}`] : []),
    "",
    ...(total > 0
      ? [
          `Total: ₹${total}${hasUnpricedCustomCake ? " (+ custom cake quote)" : ""}`,
        ]
      : ["Total: To be quoted on WhatsApp"]),
    ...(customCake?.referenceImageName
      ? [
          "",
          `Reference Image: ${customCake.referenceImageName} (I will attach this photo in WhatsApp chat)`,
        ]
      : []),
    "",
    "Please confirm availability and order details.",
  ].join("\n");

  const visibleBakes = DEMO_WEEKLY_BAKES.map((bake, index) => ({
    ...bake,
    index,
  })).filter(
    (bake) => activeCategory === "All" || bake.category === activeCategory,
  );

  const activePreviewBake =
    activePreviewIndex !== null ? DEMO_WEEKLY_BAKES[activePreviewIndex] : null;

  function previewOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowPreview(false);
    if (!hasOrder) {
      setError("Please add at least one weekly bake or customize a cake first.");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name so we know who the order is for.");
      return;
    }
    if (!date) {
      setError("Please choose a pickup date from the calendar.");
      return;
    }
    if (isClosedBakeryDay(date)) {
      setError("We’re closed on Mondays (open Tue–Sun). Please pick another day.");
      return;
    }
    const earliest = earliestOpenIso(leadTime);
    if (date < earliest) {
      setError(
        `This order needs at least ${
          leadTime === 1 ? "1 day" : `${leadTime} days`
        } notice. Earliest available: ${formatReadableDate(earliest)}.`,
      );
      return;
    }
    if (customCake && (!customCake.weight || !customCake.flavour)) {
      setError("Please select a weight and flavour for your cake.");
      return;
    }
    setError("");
    setCopied(false);
    setWhatsappSent(false);
    setShowPreview(true);
  }

  function startNewOrder() {
    setQuantities(DEMO_WEEKLY_BAKES.map(() => 0));
    setCustomCake(null);
    setDate("");
    setNote("");
    setError("");
    setCopied(false);
    setWhatsappSent(false);
    setShowPreview(false);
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

  const itemCount =
    quantities.reduce((sum, q) => sum + q, 0) +
    (customCake ? customCake.quantity : 0);

  const whatsappHref = BAKERY_CONFIG.whatsappNumber
    ? `https://api.whatsapp.com/send?phone=${BAKERY_CONFIG.whatsappNumber}&text=${encodeURIComponent(message)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;

  const draftUnitPrice = cakeDraft
    ? calculateCakeUnitPrice(
        cakeDraft.basePricePerKg,
        cakeDraft.weights,
        cakeDraft.weight,
      )
    : null;

  return (
    <>
      <div className="mx-auto max-w-[920px] px-[22px]">
        {children}
      </div>

      {/* Notebook-style menu with scrapbook photo thumbnails */}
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
              {CATEGORIES.map((category) => (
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
            {visibleBakes.map((bake) => (
              <div
                className="item flex flex-wrap items-center justify-between gap-4 py-[16px] last:border-b-0 sm:flex-nowrap"
                key={bake.id}
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActivePreviewIndex(bake.index)}
                    aria-label={`Preview ${bake.name}`}
                    className="relative h-16 w-16 shrink-0 -rotate-2 cursor-pointer border-0 bg-[var(--butter)] p-1 shadow-[2px_3px_0_var(--check)] transition hover:rotate-0 hover:scale-105 sm:h-[72px] sm:w-[72px]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 left-1/2 h-2.5 w-7 -translate-x-1/2 rotate-2 bg-[var(--leaf)] opacity-90"
                    />
                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src={bake.image}
                        alt={bake.name}
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    </div>
                  </button>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3>{bake.name}</h3>
                      {quantities[bake.index] > 0 && (
                        <span className="rounded-full bg-[var(--butter)] px-2.5 py-0.5 text-xs font-bold text-[var(--jam)]">
                          {quantities[bake.index]} in slip
                        </span>
                      )}
                    </div>
                    <p className="text-[0.95rem] opacity-90">
                      {bake.description}, <strong>₹{bake.price}</strong>
                    </p>
                    {bake.isCustomizableCake && (
                      <button
                        type="button"
                        onClick={() => openWeeklyCakeModal(bake)}
                        className="mt-1 cursor-pointer border-0 bg-transparent p-0 text-xs font-bold text-[var(--jam)] underline underline-offset-4"
                      >
                        {customCake?.id === bake.id
                          ? "Edit custom cake"
                          : "Customize flavour, weight & eggless →"}
                      </button>
                    )}
                  </div>
                </div>
                <div className="qty flex items-center gap-[10px] whitespace-nowrap">
                  <button
                    type="button"
                    aria-label={`Remove one ${bake.name}`}
                    onClick={() => changeQuantity(bake.index, -1)}
                  >
                    −
                  </button>
                  <output id={`q${bake.index}`}>{quantities[bake.index]}</output>
                  <button
                    type="button"
                    aria-label={`Add one ${bake.name}`}
                    onClick={() => changeQuantity(bake.index, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Celebration cakes section */}
      <section className="band-cakes-boho pt-[96px] pb-[72px] sm:pt-[112px]" id="cakes" data-reveal="">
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
            <p className="m-0 text-[#fdf6e9]/85">
              For birthdays, anniversaries and the “we just felt like it” days.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {DEMO_CELEBRATION_CAKES.map((option) => (
              <div className="cake-card flex flex-col justify-between gap-4 p-4" key={option.id}>
                <div>
                  <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <Image
                      src={option.image}
                      alt={option.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover"
                    />
                  </div>
                  <h3>{option.name}</h3>
                  <p className="mt-1.5 mb-0 text-[0.95rem] opacity-90">{option.description}</p>
                </div>
                <button
                  type="button"
                  className="btn w-full text-center"
                  aria-label={`Choose ${option.name}`}
                  onClick={() => openCelebrationCakeModal(option)}
                >
                  {customCake?.id === option.id ? "Edit cake" : "Choose cake"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order section */}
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
                  <span className="text-[0.95rem] opacity-90">
                    Choose weekly bakes or customize a cake with your flavour, weight &amp; message.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--butter)] text-sm font-bold text-[var(--jam)]">
                  2
                </span>
                <div>
                  <strong className="block">Fill in the slip</strong>
                  <span className="text-[0.95rem] opacity-90">
                    Add your name, Tuesday–Sunday pickup day, and any allergies or notes.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--butter)] text-sm font-bold text-[var(--jam)]">
                  3
                </span>
                <div>
                  <strong className="block">Request on WhatsApp</strong>
                  <span className="text-[0.95rem] opacity-90">
                    Sending opens an order request — your order is confirmed once we reply with availability.
                  </span>
                </div>
              </li>
            </ol>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-[var(--bg)]/80 px-3 py-1">Eggless on request</span>
              <span className="rounded-full bg-[var(--bg)]/80 px-3 py-1">Closed Mondays</span>
              <span className="rounded-full bg-[var(--bg)]/80 px-3 py-1">Wheat, dairy &amp; nuts kitchen</span>
            </div>
          </div>

          <form
            className="slip"
            onSubmit={previewOrder}
            onChange={() => {
              setShowPreview(false);
              setError("");
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-[var(--butter)] opacity-90 shadow-sm"
            />
            <p
              className="m-0 text-base leading-none text-[var(--jam)]"
              style={{ fontFamily: "Gaegu, cursive" }}
            >
              {BAKERY_CONFIG.name} · Order Pad
            </p>
            <h3 className="mt-1">Your order slip</h3>
            <p className="whitespace-pre-line text-[0.95rem]" id="lines" aria-live="polite">
              {hasOrder ? orderSummary : "Your slip is empty. Choose a weekly bake or customize a cake."}
            </p>
            {customCake && (
              <div className="border-0 border-b-2 border-dotted border-[var(--check)] pb-4">
                <div className="rounded-lg bg-[var(--butter)] p-3 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-[var(--jam)]">
                        {customCake.quantity} × {customCake.name}
                      </div>
                      <div className="mt-0.5 text-xs opacity-90">
                        {customCake.weight} · {customCake.flavour} · {customCake.preference}
                        {customCake.unitPrice !== null
                          ? ` · ₹${customCake.unitPrice * customCake.quantity}`
                          : " · Quote on WhatsApp"}
                      </div>
                      {customCake.cakeMessage.trim() && (
                        <div className="mt-1 text-base leading-tight" style={{ fontFamily: "Gaegu, cursive" }}>
                          “{customCake.cakeMessage.trim()}”
                        </div>
                      )}
                      {customCake.referenceImageName && (
                        <div className="mt-1 text-xs opacity-80">
                          📎 Reference: {customCake.referenceImageName}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs">
                    <button
                      type="button"
                      className="cursor-pointer border-0 bg-transparent p-0 font-bold text-[var(--jam)] underline underline-offset-4"
                      onClick={() => {
                        const match = DEMO_CELEBRATION_CAKES.find(
                          (c) => c.id === customCake.id,
                        );
                        if (match) {
                          openCelebrationCakeModal(match);
                        } else {
                          const weeklyMatch = DEMO_WEEKLY_BAKES.find(
                            (b) => b.id === customCake.id,
                          );
                          if (weeklyMatch) openWeeklyCakeModal(weeklyMatch);
                        }
                      }}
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
            <input
              id="name"
              required
              autoComplete="name"
              placeholder="e.g. Pihu"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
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
              describedBy={customCake ? "cake-lead-time" : undefined}
            />
            {customCake && (
              <small id="cake-lead-time" className="mt-1 block text-xs opacity-80">
                Requires {customCake.leadTimeDays} {customCake.leadTimeDays === 1 ? "day" : "days"} advance notice (closed Mondays).
              </small>
            )}
            <label htmlFor="msg">Anything we should know?</label>
            <textarea
              id="msg"
              rows={2}
              placeholder="Allergies, less sugar…"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
            <p className="mt-4 mb-0">
              <button className="btn w-full sm:w-auto" type="submit">
                Preview WhatsApp request
              </button>
            </p>
            {error && (
              <p role="alert" className="mt-3 mb-0 text-sm font-bold text-[var(--jam)]">
                {error}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Story + Photo gallery with Cozy Cafe Fairy Lights */}
      <div className="cafe-lights-band pt-10">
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
              {galleryPhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  className="shot text-left"
                  onClick={() => setActivePreviewIndex(photo.bakeIndex)}
                  aria-label={`Inspect ${photo.caption}`}
                >
                  <figure className="m-0">
                    <div className="relative mb-2 aspect-[4/3] w-full overflow-hidden rounded-sm">
                      <Image
                        src={photo.image}
                        alt={photo.caption}
                        fill
                        sizes="(max-width: 640px) 100vw, 280px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Product / Photo preview modal */}
      {activePreviewBake && activePreviewIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-[var(--bg)] shadow-2xl">
            <div className="cloth !h-7 opacity-90" aria-hidden="true" />
            <div className="p-6 pt-3">
              <div className="mb-4 flex items-start justify-between gap-4">
                <h3 id="photo-modal-title">{activePreviewBake.name}</h3>
                <button
                  type="button"
                  onClick={() => setActivePreviewIndex(null)}
                  aria-label="Close photo details"
                  className="cursor-pointer rounded-full border-0 bg-transparent px-2 py-1 text-2xl leading-none text-[var(--ink)] opacity-75 hover:opacity-100"
                >
                  ×
                </button>
              </div>
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={activePreviewBake.image}
                  alt={activePreviewBake.name}
                  fill
                  sizes="420px"
                  className="object-cover"
                />
              </div>
              <p className="mt-0 mb-4">
                {activePreviewBake.description}, <strong>₹{activePreviewBake.price}</strong>
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => changeQuantity(activePreviewIndex, 1)}
                  >
                    {quantities[activePreviewIndex] > 0
                      ? `Add another (${quantities[activePreviewIndex]} in slip)`
                      : "Add to order"}
                  </button>
                  {activePreviewBake.isCustomizableCake && (
                    <button
                      type="button"
                      className="pill"
                      onClick={() => {
                        setActivePreviewIndex(null);
                        openWeeklyCakeModal(activePreviewBake);
                      }}
                    >
                      Customize
                    </button>
                  )}
                </div>
                {quantities[activePreviewIndex] > 0 && (
                  <a
                    href="#order"
                    className="underline underline-offset-4"
                    onClick={() => setActivePreviewIndex(null)}
                  >
                    View order slip
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cake customizer modal */}
      {cakeDraft && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cake-modal-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-[var(--bg)] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="cloth !h-8 opacity-90" aria-hidden="true" />
            <div className="px-6 pb-6 pt-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="m-0 text-lg leading-none text-[var(--jam)]"
                    style={{ fontFamily: "Gaegu, cursive" }}
                  >
                    Custom cake order pad
                  </p>
                  <h3 id="cake-modal-title" className="mt-1">
                    {cakeDraft.name}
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
                <div className="flex items-center justify-between text-xs font-bold text-[var(--jam)]">
                  <span>Live cake card</span>
                  <span>
                    {draftUnitPrice !== null
                      ? `₹${draftUnitPrice * cakeDraft.quantity}`
                      : "Quote on WhatsApp"}
                  </span>
                </div>
                <div className="mt-0.5 text-sm font-bold">
                  {cakeDraft.quantity} × {cakeDraft.weight || "Pick weight"} ·{" "}
                  {cakeDraft.flavour || "Pick flavour"} · {cakeDraft.preference}
                </div>
                <div
                  className="mt-2 rounded-lg bg-[var(--bg)] px-3 py-2 text-center text-lg leading-tight"
                  style={{ fontFamily: "Gaegu, cursive" }}
                >
                  {cakeDraft.cakeMessage.trim()
                    ? `“${cakeDraft.cakeMessage.trim()}”`
                    : "Your cake message appears here"}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="block text-sm font-bold">Flavour</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {cakeDraft.flavours.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={cakeDraft.flavour === option}
                        onClick={() => {
                          setCakeDraft({ ...cakeDraft, flavour: option });
                          setCakeModalError("");
                        }}
                        className={`pill text-xs ${cakeDraft.flavour === option ? "pill-active" : ""}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-bold">Weight</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {cakeDraft.weights.map((option) => (
                      <button
                        key={option.label}
                        type="button"
                        aria-pressed={cakeDraft.weight === option.label}
                        onClick={() => {
                          setCakeDraft({ ...cakeDraft, weight: option.label });
                          setCakeModalError("");
                        }}
                        className={`pill text-xs ${cakeDraft.weight === option.label ? "pill-active" : ""}`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-sm font-bold">Preference</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {EGG_PREFERENCES.map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          aria-pressed={cakeDraft.preference === pref}
                          onClick={() =>
                            setCakeDraft({ ...cakeDraft, preference: pref })
                          }
                          className={`pill text-xs ${cakeDraft.preference === pref ? "pill-active" : ""}`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="block text-sm font-bold">Quantity</span>
                    <div className="qty mt-2 flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label="Decrease cake quantity"
                        onClick={() =>
                          setCakeDraft({
                            ...cakeDraft,
                            quantity: Math.max(1, cakeDraft.quantity - 1),
                          })
                        }
                      >
                        −
                      </button>
                      <output>{cakeDraft.quantity}</output>
                      <button
                        type="button"
                        aria-label="Increase cake quantity"
                        onClick={() =>
                          setCakeDraft({
                            ...cakeDraft,
                            quantity: cakeDraft.quantity + 1,
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-cake-message" className="mt-0 text-sm">
                    What should we write on the cake?
                  </label>
                  <input
                    id="modal-cake-message"
                    placeholder="Happy Birthday Pihu"
                    value={cakeDraft.cakeMessage}
                    onChange={(event) =>
                      setCakeDraft({ ...cakeDraft, cakeMessage: event.target.value })
                    }
                  />
                </div>

                <div>
                  <label htmlFor="modal-cake-instructions" className="mt-0 text-sm">
                    Special instructions
                  </label>
                  <input
                    id="modal-cake-instructions"
                    placeholder="Less sugar, colour theme, allergies…"
                    value={cakeDraft.instructions}
                    onChange={(event) =>
                      setCakeDraft({ ...cakeDraft, instructions: event.target.value })
                    }
                  />
                </div>

                <div>
                  <label htmlFor="modal-cake-reference" className="mt-0 text-sm">
                    Reference image (optional)
                  </label>
                  <input
                    id="modal-cake-reference"
                    type="file"
                    accept="image/*"
                    onChange={handleDraftReferenceImage}
                    className="mt-1 border-0 text-xs"
                  />
                  {cakeDraft.referenceImageUrl && (
                    <div className="mt-2 flex items-center gap-3 rounded-lg bg-[var(--butter)] p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cakeDraft.referenceImageUrl}
                        alt="Cake reference preview"
                        className="h-12 w-12 rounded object-cover"
                      />
                      <div className="min-w-0 flex-1 text-xs">
                        <div className="truncate font-bold">{cakeDraft.referenceImageName}</div>
                        <button
                          type="button"
                          onClick={() =>
                            setCakeDraft({
                              ...cakeDraft,
                              referenceImageName: "",
                              referenceImageUrl: "",
                            })
                          }
                          className="mt-0.5 cursor-pointer border-0 bg-transparent p-0 text-[var(--jam)] underline"
                        >
                          Remove photo
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {cakeModalError && (
                <p role="alert" className="mt-3 mb-0 text-sm font-bold text-[var(--jam)]">
                  {cakeModalError}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button type="button" className="btn" onClick={saveCakeFromModal}>
                  Add to order
                </button>
                {customCake?.id === cakeDraft.id && (
                  <button
                    type="button"
                    className="cursor-pointer border-0 bg-transparent p-0 text-sm underline underline-offset-4 opacity-80"
                    onClick={() => {
                      clearCake();
                      setCakeDraft(null);
                    }}
                  >
                    Remove cake
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp receipt preview modal */}
      {showPreview && hasOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-preview-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-[var(--bg)] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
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
                      {whatsappSent ? "Handed to WhatsApp" : `${BAKERY_CONFIG.name} · Order Request`}
                    </p>
                    <h3 id="whatsapp-preview-title" className="mt-1">
                      {whatsappSent ? "Almost done!" : "Ready to send"}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowPreview(false);
                    setWhatsappSent(false);
                  }}
                  aria-label="Close WhatsApp preview"
                  className="cursor-pointer rounded-full border-0 bg-transparent px-2 py-1 text-2xl leading-none text-[var(--ink)] opacity-75 transition hover:opacity-100"
                >
                  ×
                </button>
              </div>

              {whatsappSent ? (
                <div className="mt-5">
                  <div className="rounded-xl bg-[var(--butter)] p-5 shadow-[4px_7px_0_var(--check)]">
                    <p className="m-0 text-[0.95rem] leading-relaxed text-[var(--ink)]">
                      Your order request opened in WhatsApp. Once you hit <strong>Send</strong> there,
                      we’ll reply shortly to confirm availability and final details.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button type="button" className="btn" onClick={startNewOrder}>
                      Start a new order
                    </button>
                    <button
                      type="button"
                      className="pill"
                      onClick={() => setWhatsappSent(false)}
                    >
                      Back to slip
                    </button>
                  </div>
                </div>
              ) : (
                <>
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
                      className="m-0 mb-3 border-0 border-b-2 border-dotted border-[var(--check)] pb-2 text-lg leading-tight text-[var(--jam)]"
                      style={{ fontFamily: "Gaegu, cursive" }}
                    >
                      Baked fresh for {name.trim()} · {readablePickupDate}
                    </p>
                    <p className="m-0 whitespace-pre-wrap [overflow-wrap:anywhere] text-[0.94rem] leading-relaxed text-[var(--ink)]">
                      {message}
                    </p>
                  </div>

                  <p className="mt-0 mb-2 text-xs leading-relaxed opacity-85">
                    <strong>Order Request vs. Confirmed Order:</strong> Sending this opens an{" "}
                    <em>order request</em> on WhatsApp. Your order is confirmed only after we reply with
                    availability and final details.
                  </p>
                  {customCake?.referenceImageName && (
                    <p className="mt-0 mb-3 rounded-lg bg-[var(--butter)] px-3 py-2 text-xs font-bold text-[var(--jam)]">
                      📎 WhatsApp links cannot auto-attach photos — please attach{" "}
                      <span className="underline">{customCake.referenceImageName}</span> manually once
                      WhatsApp opens.
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      className="btn"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener"
                      onClick={() => setWhatsappSent(true)}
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
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating order summary pill */}
      {hasOrder && !showPreview && activePreviewIndex === null && !cakeDraft && (
        <a
          href="#order"
          className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[var(--jam)] px-4 py-2.5 text-sm font-bold text-[var(--bg)] no-underline shadow-[0_10px_25px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5"
        >
          <span>🧺 {itemCount} {itemCount === 1 ? "item" : "items"}</span>
          {total > 0 && <span>· ₹{total}</span>}
          <span aria-hidden="true">→</span>
        </a>
      )}
    </>
  );
}
