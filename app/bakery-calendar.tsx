"use client";

import { useEffect, useRef, useState } from "react";
import { BAKERY_CONFIG } from "./bakery-config";

const weekdays = ["S", "M", "T", "W", "T", "F", "S"] as const;
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function toIsoDate(year: number, monthIndex: number, day: number) {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export function parseIsoDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function isClosedBakeryDay(iso: string) {
  const dayOfWeek = parseIsoDate(iso).getDay();
  return BAKERY_CONFIG.closedWeekdays.includes(dayOfWeek);
}

export function earliestOpenIso(daysAhead: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  while (BAKERY_CONFIG.closedWeekdays.includes(date.getDay())) {
    date.setDate(date.getDate() + 1);
  }
  return toIsoDate(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatReadableDate(iso: string) {
  const date = parseIsoDate(iso);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BakeryCalendar({
  id,
  value,
  leadTime,
  onChange,
  describedBy,
}: {
  id: string;
  value: string;
  leadTime: number;
  onChange: (nextIso: string) => void;
  describedBy?: string;
}) {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(2027);
  const [viewMonth, setViewMonth] = useState(0);
  const [minDate, setMinDate] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function openCalendar() {
    const earliest = earliestOpenIso(leadTime);
    setMinDate(earliest);
    const anchor = value ? parseIsoDate(value) : parseIsoDate(earliest);
    setViewYear(anchor.getFullYear());
    setViewMonth(anchor.getMonth());
    setOpen((prev) => !prev);
  }

  function prevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
  const totalCells = 42;
  const cells = Array.from({ length: totalCells }, (_, idx) => {
    if (idx < firstDayOffset) {
      const day = prevMonthDays - firstDayOffset + idx + 1;
      const month = viewMonth === 0 ? 11 : viewMonth - 1;
      const year = viewMonth === 0 ? viewYear - 1 : viewYear;
      return { day, iso: toIsoDate(year, month, day), outside: true };
    }
    const dayOffset = idx - firstDayOffset + 1;
    if (dayOffset <= daysInMonth) {
      return { day: dayOffset, iso: toIsoDate(viewYear, viewMonth, dayOffset), outside: false };
    }
    const day = dayOffset - daysInMonth;
    const month = viewMonth === 11 ? 0 : viewMonth + 1;
    const year = viewMonth === 11 ? viewYear + 1 : viewYear;
    return { day, iso: toIsoDate(year, month, day), outside: true };
  });

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={openCalendar}
        aria-expanded={open}
        aria-describedby={describedBy}
        className="flex min-h-[40px] w-full cursor-pointer items-center justify-between border-0 border-b-2 border-[var(--ink)] bg-transparent py-1.5 text-left font-inherit text-[var(--ink)]"
      >
        <span className={value ? "" : "opacity-60"}>
          {value ? formatReadableDate(value) : "Choose a pickup day"}
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[var(--jam)]"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="3" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose pickup date"
          className="absolute top-full left-0 z-40 mt-2 w-[268px] max-w-[calc(100vw-3rem)] rounded-lg border border-[var(--check)] bg-[var(--butter)] p-3.5 text-[var(--ink)] shadow-[0_14px_32px_rgba(0,0,0,0.38)]"
        >
          <div className="mb-2 flex items-center justify-between">
            <span
              className="text-sm font-bold text-[var(--ink)]"
              style={{ fontFamily: "'Young Serif', Georgia, serif" }}
            >
              {months[viewMonth]} {viewYear}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prevMonth}
                aria-label="Previous month"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded border-0 bg-transparent text-sm text-[var(--ink)] transition hover:bg-[var(--bg)]/30"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={nextMonth}
                aria-label="Next month"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded border-0 bg-transparent text-sm text-[var(--ink)] transition hover:bg-[var(--bg)]/30"
              >
                ↓
              </button>
            </div>
          </div>

          <p className="mt-0 mb-2 text-[11px] opacity-75">
            Open Tue–Sun · Closed Mondays
          </p>

          <div className="mb-1 grid grid-cols-7 text-center text-xs font-bold opacity-80">
            {weekdays.map((day, idx) => (
              <span key={`${day}-${idx}`} className="py-1">
                {day}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center text-xs">
            {cells.map(({ day, iso, outside }) => {
              const closed = isClosedBakeryDay(iso);
              const disabled = iso < minDate || closed;
              const selected = iso === value;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  title={closed ? "Bakery is closed on Mondays" : undefined}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`h-8 w-full rounded-[4px] border-0 text-xs transition ${
                    selected
                      ? "cursor-pointer bg-[var(--jam)] font-bold text-[var(--bg)]"
                      : disabled
                        ? "cursor-not-allowed bg-transparent text-[var(--ink)] opacity-25"
                        : outside
                          ? "cursor-pointer bg-transparent text-[var(--ink)] opacity-55 hover:bg-[var(--bg)]/30"
                          : "cursor-pointer bg-transparent text-[var(--ink)] hover:bg-[var(--bg)]/35"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className="cursor-pointer border-0 bg-transparent p-0 font-bold text-[var(--jam)] hover:underline"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(minDate);
                setOpen(false);
              }}
              className="cursor-pointer border-0 bg-transparent p-0 font-bold text-[var(--ink)] opacity-75 hover:opacity-100 hover:underline"
            >
              Earliest
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
