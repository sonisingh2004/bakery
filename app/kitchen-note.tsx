"use client";

import { useState } from "react";

const kitchenNotes = [
  "Today the house smells of cinnamon.\nFair warning: the first tray of cookies never survives the family.",
  "Butter is softening on the counter.\nGarlic herb focaccia goes into the oven at 4 pm.",
  "Weekend celebration cake slots are open.\nTell us three days ahead for custom flavours or writing.",
  "Very ripe bananas spotted on the table.\nThat means banana walnut loaf is baking tomorrow morning.",
] as const;

export default function KitchenNote() {
  const [index, setIndex] = useState(0);

  function nextNote() {
    setIndex((current) => (current + 1) % kitchenNotes.length);
  }

  return (
    <div className="note">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-base text-[var(--jam)]">From the kitchen</span>
        <span className="text-xs opacity-65">
          {index + 1} / {kitchenNotes.length}
        </span>
      </div>
      <p key={index} className="m-0 whitespace-pre-line">
        {kitchenNotes[index]}
      </p>
      <button
        type="button"
        onClick={nextNote}
        className="mt-3 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--check)] bg-[var(--bg)]/75 px-3 py-0.5 text-sm font-bold text-[var(--jam)] transition hover:bg-[var(--bg)]"
      >
        Next kitchen note ↻
      </button>
    </div>
  );
}
