"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { getChoice, journey, lead, load, rememberLanding, secondsOnPage, startJourney, subscribe, track } from "@/lib/analytics";
import { site } from "@/lib/site";

const TICK = 250;
const IDLE_AFTER = 30_000;
const DEPTHS = [10, 25, 50, 75, 90, 100];

type Section = {
  el: HTMLElement;
  name: string;
  angle: string;
  headline: string;
  position: number;
  needed: number;
  seconds: number;
  looks: number;
};

function findSections(): Section[] {
  return [...document.querySelectorAll<HTMLElement>("[data-section]")].map((el, i) => {
    const words = el.innerText.trim().split(/\s+/).length;
    return {
      el,
      name: el.dataset.section!,
      angle: el.dataset.angle ?? "",
      headline: el.querySelector("h1, h2")?.textContent?.trim().replace(/\s+/g, " ") ?? "",
      position: i + 1,
      // Half the time it takes to read every word at 240 words a minute, within reason.
      needed: Math.min(15, Math.max(3, words / 8)),
      seconds: 0,
      looks: 0,
    };
  });
}

function deepestPercent() {
  const room = document.documentElement.scrollHeight - window.innerHeight;
  return room < 20 ? 100 : Math.min(100, Math.round((window.scrollY / room) * 100));
}

/** Watches what people read, in active seconds: the tab is open and they moved in the last 30 seconds. */
function watchReading(page: string) {
  const sections = findSections();
  let current: Section | undefined;
  let look = 0;
  let lookFrom: "scrolling down" | "scrolling up" = "scrolling down";
  let lastActive = performance.now();
  let lastTick = performance.now();
  let deepest = 0;
  let furthest = 0;
  let leaves = 0;

  const endLook = (now: boolean) => {
    if (current && look >= 1) {
      current.looks += 1;
      track(
        "section_viewed",
        {
          page,
          section: current.name,
          message_angle: current.angle,
          headline: current.headline,
          section_position: current.position,
          seconds: Math.round(look * 10) / 10,
          seconds_in_section_total: Math.round(current.seconds * 10) / 10,
          look_number: current.looks,
          was_read: current.seconds >= current.needed,
          arrived_by: lookFrom,
        },
        { now },
      );
    }
    look = 0;
  };

  const tick = () => {
    const now = performance.now();
    const passed = Math.min(1, (now - lastTick) / 1000);
    lastTick = now;
    if (document.hidden || getChoice() !== "yes") return;

    const depth = deepestPercent();
    const middle = window.innerHeight * 0.45;
    const next = sections.find(({ el }) => {
      const r = el.getBoundingClientRect();
      return r.top <= middle && r.bottom > middle;
    });

    if (next !== current) {
      const from = current?.position ?? 0;
      endLook(false);
      current = next;
      lookFrom = next && next.position < from ? "scrolling up" : "scrolling down";
      if (next) furthest = Math.max(furthest, next.position);
    }

    for (const d of DEPTHS) {
      if (depth >= d && deepest < d) {
        track("scroll_depth_reached", { page, percent: d, section: current?.name ?? "footer", seconds_on_page: secondsOnPage() });
      }
    }
    deepest = Math.max(deepest, depth);

    if (now - lastActive > IDLE_AFTER) return;
    journey.secondsActive += passed;
    if (current) {
      look += passed;
      current.seconds += passed;
      if (current.seconds >= current.needed) journey.read.add(current.name);
    }
  };

  const active = () => {
    lastActive = performance.now();
  };

  const leave = () => {
    if (getChoice() !== "yes") return;
    endLook(true);
    leaves += 1;
    const reached = sections.filter((s) => s.position <= furthest);
    const longest = [...sections].sort((a, b) => b.seconds - a.seconds)[0];
    const quick = journey.secondsActive < 10 && deepest < 25;
    track(
      "page_left",
      {
        page,
        leave_number: leaves,
        seconds_active: Math.round(journey.secondsActive),
        deepest_percent: deepest,
        last_section: current?.name ?? (sections.length ? "footer" : "none"),
        furthest_section: reached.at(-1)?.name ?? "none",
        longest_section: longest?.seconds ? longest.name : "none",
        sections_read: [...journey.read],
        sections_skipped: reached.filter((s) => s.seconds < 1).map((s) => s.name),
        reading_style: quick
          ? "left quickly"
          : reached.length && journey.read.size / reached.length >= 0.5
            ? "reader"
            : "skimmer",
        order_stage: journey.orderStage,
        leads: journey.leads,
      },
      { now: true },
    );
  };

  const onHide = () => {
    if (document.hidden) leave();
    else {
      active();
      lastTick = performance.now();
    }
  };

  const signs = ["scroll", "pointerdown", "pointermove", "keydown", "touchmove"] as const;
  signs.forEach((s) => window.addEventListener(s, active, { passive: true }));
  document.addEventListener("visibilitychange", onHide);
  const timer = window.setInterval(tick, TICK);

  return () => {
    window.clearInterval(timer);
    signs.forEach((s) => window.removeEventListener(s, active));
    document.removeEventListener("visibilitychange", onHide);
    // Moving to another page of the site. Closing the tab is caught above.
    if (!document.hidden) leave();
  };
}

const sectionOf = (el: Element | null) =>
  el?.closest<HTMLElement>("[data-section]")?.dataset.section ??
  el?.closest<HTMLElement>("[data-place]")?.dataset.place ??
  "page";

function onClick(e: MouseEvent) {
  if (!(e.target instanceof Element)) return;
  const link = e.target.closest<HTMLElement>("a, button");
  const where = sectionOf(e.target);

  if (link instanceof HTMLAnchorElement && link.href.startsWith("tel:")) {
    lead("phone_call", { section: where });
  } else if (link?.dataset.interest) {
    lead("product_interest", { product: link.dataset.interest, section: where });
  } else if (link?.dataset.cta) {
    track("button_clicked", { button: link.dataset.cta, words: link.textContent?.trim() ?? "", section: where });
  } else if (!link) {
    // Photos are not links, so a tap on one means it caught the eye.
    const photo = document
      .elementsFromPoint(e.clientX, e.clientY)
      .find((el): el is HTMLImageElement => el instanceof HTMLImageElement);
    if (photo?.alt) track("photo_tapped", { photo: photo.alt, section: where });
  }
}

// "toggle" does not bubble, so it is caught on the way down.
function onToggle(e: Event) {
  const item = e.target;
  if (!(item instanceof HTMLDetailsElement) || !item.open) return;
  const question = item.querySelector("summary")?.textContent?.trim() ?? "";
  journey.questions.add(question);
  track("question_opened", { question, questions_opened_so_far: journey.questions.size });
}

function onCopy(e: ClipboardEvent) {
  if (e.target instanceof HTMLInputElement) return;
  const words = document.getSelection()?.toString().trim().replace(/\s+/g, " ") ?? "";
  if (!words) return;
  const where = sectionOf(e.target instanceof Element ? e.target : null);
  const digits = words.replace(/\D/g, "");
  if (digits.length >= 10 && site.phone.includes(digits.replace(/^0/, ""))) {
    lead("phone_number_copied", { section: where });
  } else {
    track("words_copied", { words: words.slice(0, 120), section: where });
  }
}

const serverChoice = () => "unavailable" as const;

export function Analytics() {
  const path = usePathname();
  const choice = useSyncExternalStore(subscribe, getChoice, serverChoice);

  useEffect(rememberLanding, []);

  useEffect(() => {
    if (choice !== "yes") return;
    // Let the page finish first. Analytics must never make the site slower to open.
    const idle = window.requestIdleCallback?.(() => void load(), { timeout: 3000 });
    const timer = idle === undefined ? window.setTimeout(() => void load(), 1200) : undefined;
    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("copy", onCopy);
    return () => {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("copy", onCopy);
    };
  }, [choice]);

  useEffect(() => {
    if (choice !== "yes") return;
    startJourney();
    return watchReading(path);
  }, [choice, path]);

  return null;
}
