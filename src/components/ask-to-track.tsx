"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { choose, getChoice, subscribe } from "@/lib/analytics";

const onServer = () => "unavailable" as const;

const button =
  "btn min-h-12! flex-1 border-2 border-green bg-white px-3! text-base! text-green hover:bg-mist";

export function AskToTrack() {
  const choice = useSyncExternalStore(subscribe, getChoice, onServer);
  const path = usePathname();
  // The privacy page has the same two buttons in its text.
  if (choice !== "unasked" || path === "/privacy") return null;

  return (
    <section
      aria-label="Tracking choice"
      className="ask fixed inset-x-3 bottom-3 z-40 rounded-3xl bg-white p-5 text-ink shadow-[0_12px_48px_rgb(1_64_15/0.32)] sm:right-5 sm:bottom-5 sm:left-auto sm:w-[25rem] sm:p-6"
    >
      <h2 className="text-xl text-forest">Can we learn from your visit?</h2>
      <p className="mt-2 text-[0.95rem] leading-normal text-moss">
        If you say yes, FamBest will use a tool called Mixpanel to record what you read and tap here,
        and roughly where you are. It helps us make a better page and better adverts. We never record
        your name.{" "}
        <Link href="/privacy" className="font-bold text-green underline underline-offset-4">
          Read more or change your mind
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className={button} onClick={() => choose("no")}>
          No, thank you
        </button>
        <button type="button" className={button} onClick={() => choose("yes")}>
          Yes, you can
        </button>
      </div>
    </section>
  );
}

const words = {
  yes: "You said yes. Thank you, it helps us.",
  no: "You said no. Nothing about your visit is being recorded.",
  unasked: "You have not chosen yet. Nothing about your visit is being recorded.",
  unavailable: "Tracking is off in this browser. Nothing about your visit is being recorded.",
};

export function TrackingChoice() {
  const choice = useSyncExternalStore(subscribe, getChoice, onServer);
  return (
    <div className="mt-6 max-w-2xl rounded-3xl bg-mist p-6">
      <p aria-live="polite" className="font-bold text-forest">
        {words[choice]}
      </p>
      {choice !== "unavailable" && (
        <div className="mt-4 flex max-w-sm gap-3">
          <button type="button" disabled={choice === "no"} className={`${button} disabled:opacity-45`} onClick={() => choose("no")}>
            No, thank you
          </button>
          <button type="button" disabled={choice === "yes"} className={`${button} disabled:opacity-45`} onClick={() => choose("yes")}>
            Yes, you can
          </button>
        </div>
      )}
    </div>
  );
}
