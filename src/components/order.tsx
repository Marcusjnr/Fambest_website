"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { journey, lead, track } from "@/lib/analytics";
import { stateFrom } from "@/lib/places";
import { site, telLink, whatsappLink } from "@/lib/site";
import { Keg } from "./keg";

const MAX = 200;
const SHOWN = 5;

// Where each keg sits in the pile, in keg widths from the centre and rows up.
function place(i: number, shown: number) {
  const bottom = Math.min(shown, 3);
  if (i < 3) return { x: i - (bottom - 1) / 2, y: 0 };
  return { x: i - 3 - (shown - 4) / 2, y: 1 };
}

// "10", "10l" and "10 litres" all mean the same thing. Anything else is sent as typed.
function readSize(typed: string) {
  const text = typed.trim().replace(/\s+/g, " ");
  const litres = text.match(/^(\d{1,3}(?:\.\d)?) ?(?:l|lt|ltrs?|lit(?:re|er)s?)?\.?$/i)?.[1];
  if (!litres) return { text, label: undefined, litres: undefined };
  return {
    text: `${litres} ${Number(litres) === 1 ? "litre" : "litres"}`,
    label: litres.length < 4 ? `${litres}L` : undefined,
    litres: Number(litres),
  };
}

export function Order() {
  const [count, setCount] = useState(1);
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [place_, setPlace] = useState("");
  const reduce = useReducedMotion();
  const fieldsSent = useRef(new Set<string>());

  const shown = Math.min(count, SHOWN);
  const kegWidth = shown === 1 ? "62cqw" : shown === 2 ? "46cqw" : "32cqw";
  const kegs = `${count} ${count === 1 ? "keg" : "kegs"}`;
  const wanted = readSize(size);
  const set = (n: number) => {
    began("number of kegs");
    setCount(Math.max(1, Math.min(MAX, n)));
  };

  // What was ordered is counted. The name, and the exact words typed, are not.
  const order = () => ({
    kegs: count,
    size_litres: wanted.litres,
    total_litres: wanted.litres && wanted.litres * count,
    size_was: !wanted.text ? "empty" : wanted.litres ? "a number of litres" : "other words",
    delivery_state: stateFrom(place_),
    gave_name: name.trim() !== "",
  });

  function began(field: string) {
    if (journey.orderStage !== "not started") return;
    journey.orderStage = "started";
    track("order_started", { first_field: field });
  }

  function filled(field: string, value: string) {
    if (!value.trim() || fieldsSent.current.has(field)) return;
    fieldsSent.current.add(field);
    track("order_field_filled", { field });
  }

  const message = [
    `Hello FamBest, I would like to order ${kegs} of palm oil.`,
    wanted.text && `Size: ${wanted.text}.`,
    name.trim() && `My name is ${name.trim()}.`,
    place_.trim() && `I am in ${place_.trim()}.`,
    "Please send me today’s price and the delivery cost.",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="wrap relative grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
      <div className="lg:col-span-6">
        <h2 className="text-h2">Tell us how much oil you need</h2>
        <p className="mt-5 max-w-lg text-lead">
          We will reply with today’s price and what it costs to bring it to you. You will know
          everything before you pay for anything.
        </p>

        <form
          className="mt-10 max-w-lg"
          onInvalid={() => track("order_blocked", { reason: "no size typed", ...order() })}
          onSubmit={(e) => {
            e.preventDefault();
            journey.orderStage = "sent";
            lead("whatsapp_order", order());
            window.open(whatsappLink(message), "_blank", "noopener");
          }}
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center rounded-full bg-white p-1.5 text-forest">
              <button
                type="button"
                aria-label="One keg less"
                disabled={count === 1}
                onClick={() => set(count - 1)}
                className="grid size-12 place-items-center rounded-full text-3xl leading-none font-bold transition-[background-color,transform] duration-150 enabled:hover:bg-mist enabled:active:scale-95 disabled:opacity-35"
              >
                <span aria-hidden="true">−</span>
              </button>
              <input
                aria-label="Number of kegs"
                inputMode="numeric"
                value={count}
                onFocus={(e) => e.target.select()}
                onChange={(e) => set(Number(e.target.value.replace(/\D/g, "")) || 1)}
                className="w-16 bg-transparent pt-1 text-center font-display text-3xl font-bold"
              />
              <button
                type="button"
                aria-label="One keg more"
                disabled={count === MAX}
                onClick={() => set(count + 1)}
                className="grid size-12 place-items-center rounded-full text-3xl leading-none font-bold transition-[background-color,transform] duration-150 enabled:hover:bg-mist enabled:active:scale-95 disabled:opacity-35"
              >
                <span aria-hidden="true">+</span>
              </button>
            </div>
            <p aria-live="polite" className="font-display text-xl font-semibold text-butter">
              {kegs}
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="block font-bold sm:col-span-2">
              What size do you want?
              <input
                value={size}
                onChange={(e) => {
                  began("size");
                  setSize(e.target.value);
                }}
                onBlur={() => filled("size", size)}
                required
                pattern=".*\S.*"
                title="Type the size you want, for example 10 litres"
                placeholder="For example, 10 litres"
                autoComplete="off"
                maxLength={80}
                className="mt-2 block h-13 w-full rounded-xl bg-white px-4 font-normal text-ink placeholder:text-moss"
              />
            </label>
            <label className="block font-bold">
              Your name
              <input
                value={name}
                onChange={(e) => {
                  began("name");
                  setName(e.target.value);
                }}
                onBlur={() => filled("name", name)}
                autoComplete="name"
                maxLength={80}
                className="mt-2 block h-13 w-full rounded-xl bg-white px-4 font-normal text-ink"
              />
            </label>
            <label className="block font-bold">
              Your town or area
              <input
                value={place_}
                onChange={(e) => {
                  began("town");
                  setPlace(e.target.value);
                }}
                onBlur={() => filled("town", place_)}
                autoComplete="address-level2"
                maxLength={120}
                className="mt-2 block h-13 w-full rounded-xl bg-white px-4 font-normal text-ink"
              />
            </label>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button type="submit" className="btn bg-butter text-forest hover:bg-white">
              Order on WhatsApp
            </button>
            <a href={telLink} className="textlink text-lg">
              Call {site.phoneDisplay}
            </a>
          </div>
        </form>
      </div>

      <div
        className="@container relative mx-auto h-[20rem] w-full max-w-[34rem] sm:h-[30rem] lg:col-span-6"
        role="img"
        aria-label={`${kegs} of FamBest palm oil`}
      >
        <AnimatePresence initial={false}>
          {Array.from({ length: shown }, (_, i) => {
            const p = place(i, shown);
            const at = `translate(${(p.x * 102 - 50).toFixed(1)}%, ${(-p.y * 88).toFixed(1)}%)`;
            return (
              <motion.div
                key={i}
                className="absolute bottom-0 left-1/2"
                style={{ width: kegWidth, zIndex: p.y }}
                initial={reduce ? { opacity: 0, transform: at } : { opacity: 0, transform: `${at} translateY(-45%) rotate(-5deg)` }}
                animate={{ opacity: 1, transform: `${at} translateY(0%) rotate(0deg)` }}
                exit={{ opacity: 0, transform: reduce ? at : `${at} translateY(-18%) rotate(4deg)`, transition: { duration: 0.18 } }}
                transition={{
                  transform: reduce ? { duration: 0 } : { type: "spring", duration: 0.55, bounce: 0.22 },
                  opacity: { duration: 0.16 },
                }}
              >
                <Keg className="h-auto w-full" size={wanted.label} />
              </motion.div>
            );
          })}
        </AnimatePresence>
        {count > SHOWN && (
          <p className="absolute top-2 right-0 font-display text-xl font-semibold text-butter">
            and {count - SHOWN} more
          </p>
        )}
      </div>
    </div>
  );
}
