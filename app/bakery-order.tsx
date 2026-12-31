"use client";

import { useState, type ReactNode } from "react";

const whatsappNumber = "910000000000";
const bakes = [
  ["Banana walnut loaf", "Very ripe bananas, toasted walnuts. 500 g", 350],
  ["Chocolate fudge cake", "Dark, dense and unapologetic. Half kilo", 650],
  ["Brown butter cookies", "Crisp edges, soft middles. Box of 6", 280],
  ["Cinnamon rolls", "Sticky, with cream cheese icing. Box of 4", 360],
  ["Garlic herb focaccia", "Olive oil, rosemary, flaky salt. One tray", 240],
] as const;

export default function BakeryOrder({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState(() => bakes.map(() => 0));
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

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
  const hasBakes = lines.length > 0;
  const orderSummary = [...lines, `Total: ₹${total}`].join("\n");
  const message = `Hi! I’d like to order:\n${orderSummary}\nName: ${name}\nDay: ${date}\nNote: ${note}`;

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
          <div className="slip">
            <h3>Your order slip</h3>
            <p className="whitespace-pre-line" id="lines" aria-live="polite">
              {hasBakes ? orderSummary : "Your slip is empty. Add something from this week’s bakes."}
            </p>
            <label htmlFor="name">Your name</label>
            <input id="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
            <label htmlFor="date">Day you need it</label>
            <input id="date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            <label htmlFor="msg">Anything we should know?</label>
            <textarea id="msg" rows={2} placeholder="Message on the cake, less sugar…" value={note} onChange={(event) => setNote(event.target.value)} />
            <p>
              <a
                className="btn"
                id="send"
                target={hasBakes ? "_blank" : "_self"}
                rel="noopener"
                href={hasBakes ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : "#menu"}
              >
                Send on WhatsApp
              </a>
            </p>
            <p id="warn" role="status" />
          </div>
        </div>
      </section>
    </>
  );
}
