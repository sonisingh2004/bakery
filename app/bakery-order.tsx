"use client";

import { useState, type FormEvent, type ReactNode } from "react";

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
const bakes = [
  ["Banana walnut loaf", "Very ripe bananas, toasted walnuts. 500 g", 350],
  ["Chocolate fudge cake", "Dark, dense and unapologetic. Half kilo", 650],
  ["Brown butter cookies", "Crisp edges, soft middles. Box of 6", 280],
  ["Cinnamon rolls", "Sticky, with cream cheese icing. Box of 4", 360],
  ["Garlic herb focaccia", "Olive oil, rosemary, flaky salt. One tray", 240],
] as const;

export default function BakeryOrder({
  children,
  story,
}: {
  children: ReactNode;
  story: ReactNode;
}) {
  const [quantities, setQuantities] = useState(() => bakes.map(() => 0));
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [cake, setCake] = useState<(typeof celebrationCakes)[number]>();
  const [size, setSize] = useState("");
  const [flavour, setFlavour] = useState("");
  const [cakeMessage, setCakeMessage] = useState("");
  const [minDate, setMinDate] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState("");
  const leadTime = cake ? 3 : 1;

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

  const lines = bakes.flatMap(([name], index) =>
    quantities[index] ? [`${quantities[index]} × ${name}`] : [],
  );
  const total = bakes.reduce(
    (sum, [, , price], index) => sum + price * quantities[index],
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
    setShowPreview(true);
  }

  return (
    <>
      <div className="mx-auto max-w-[920px] px-[22px]">
        {children}
        <section className="py-[54px]" id="menu">
          <h2>This week’s bakes</h2>
          <div id="list">
            {bakes.map(([name, description, price], index) => (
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
            {showPreview && hasOrder && (
              <div className="border-t-2 border-dotted border-[var(--check)] pt-4">
                <h3>WhatsApp message preview</h3>
                <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{message}</p>
                <p>This demo opens WhatsApp with your message so you can choose a chat.</p>
                <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener">
                  Open in WhatsApp
                </a>
              </div>
            )}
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
      </div>
    </>
  );
}
