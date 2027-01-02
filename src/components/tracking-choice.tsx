"use client";

import { useSyncExternalStore } from "react";
import { choose, getChoice, subscribe } from "@/lib/analytics";

const onServer = () => "unavailable" as const;

const words = {
  yes: "Recording is on in this browser.",
  no: "You turned recording off. Nothing about your visit is being recorded.",
  unavailable: "Recording is off in this browser. Nothing about your visit is being recorded.",
};

export function TrackingChoice() {
  const choice = useSyncExternalStore(subscribe, getChoice, onServer);
  return (
    <div className="mt-6 max-w-2xl rounded-3xl bg-mist p-6">
      <p aria-live="polite" className="font-bold text-forest">
        {words[choice]}
      </p>
      {choice !== "unavailable" && (
        <button
          type="button"
          className="btn mt-4 min-h-12! border-2 border-green bg-white text-base! text-green hover:bg-mist"
          onClick={() => choose(choice === "yes" ? "no" : "yes")}
        >
          {choice === "yes" ? "Turn recording off" : "Turn recording on"}
        </button>
      )}
    </div>
  );
}
