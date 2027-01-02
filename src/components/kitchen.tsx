"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import egusi from "@/images/dish-egusi.jpg";
import efo from "@/images/dish-efo.jpg";
import moinMoin from "@/images/dish-moin-moin.jpg";
import plantain from "@/images/dish-plantain.jpg";
import { journey, track } from "@/lib/analytics";

const dishes = [
  {
    name: "Egusi soup",
    image: egusi,
    alt: "A bowl of egusi soup with assorted meat, held in two hands",
    tip: "Warm the oil gently and fry your onions first. Drop the egusi in lumps, then leave it alone for a few minutes. That patience is where the flavour comes from.",
  },
  {
    name: "Efo riro",
    image: efo,
    alt: "A white plate of rich vegetable soup shining with red oil",
    tip: "Fry the pepper until the oil floats back to the top. Don’t rush that part. When you see the oil again, your vegetables can go in.",
  },
  {
    name: "Moin moin",
    image: moinMoin,
    alt: "Red palm oil and pepper being poured into white bean batter",
    tip: "Stir warm palm oil into the blended beans before you wrap them. It gives you that lovely colour and keeps everything soft.",
  },
  {
    name: "Boiled plantain",
    image: plantain,
    alt: "Boiled plantain and dried fish on a grey plate, with bowls of sauce",
    tip: "Some evenings nobody wants to cook. Warm the oil, add pepper, onions and a pinch of salt. Dip and eat. Dinner is done.",
  },
];

export function Kitchen() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dish = dishes[active];

  function choose(i: number) {
    setActive(i);
    if (i === active) return;
    journey.dishes.add(dishes[i].name);
    track("dish_viewed", { dish: dishes[i].name, dishes_viewed_so_far: journey.dishes.size });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const move: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: dishes.length - 1,
    };
    if (!(e.key in move)) return;
    e.preventDefault();
    const next = (move[e.key] + dishes.length) % dishes.length;
    choose(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
      <div className="md:order-2">
        <div className="relative mx-auto aspect-square w-full max-w-[20rem] md:max-w-[34rem]">
          <AnimatePresence initial={false}>
            <motion.div
              key={dish.name}
              className="absolute inset-0 overflow-hidden rounded-full"
              initial={reduce ? { opacity: 0, transform: "rotate(0deg) scale(1)" } : { opacity: 0, transform: "rotate(-38deg) scale(0.94)" }}
              animate={{ opacity: 1, transform: "rotate(0deg) scale(1)" }}
              exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.12 } }}
              transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
            >
              <Image
                src={dish.image}
                alt={dish.alt}
                fill
                sizes="(min-width: 768px) 544px, 320px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div>
        <h2 className="text-h2 text-forest">What are you cooking tonight?</h2>
        <div
          role="tablist"
          aria-label="Dishes"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="mt-8 flex flex-col items-start"
        >
          {dishes.map((d, i) => (
            <button
              key={d.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`dish-tab-${i}`}
              aria-selected={i === active}
              aria-controls="dish-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => choose(i)}
              className={`py-2 text-left font-display text-h3 font-semibold underline decoration-[3px] underline-offset-[0.28em] transition-colors duration-200 ${
                i === active
                  ? "text-forest decoration-green"
                  : "text-forest/70 decoration-transparent hover:text-forest"
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="dish-panel"
          aria-labelledby={`dish-tab-${active}`}
          className="mt-6 min-h-[8.5rem] max-w-md text-lead text-ink"
        >
          <p>{dish.tip}</p>
        </div>
      </div>
    </div>
  );
}
