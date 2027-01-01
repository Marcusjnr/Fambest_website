import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { credits } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "The photographers whose work appears on the FamBest website.",
};

export default function PhotoCredits() {
  return (
    <>
      <Header />
      <main id="main" className="wrap pt-36 pb-24">
        <h1 className="text-h2 text-forest">Photo credits</h1>
        <p className="mt-6 max-w-2xl text-lead text-moss">
          These photographers took the pictures on this website, and we are grateful. The people in them
          are not FamBest staff or customers, and the places are not our farm. Some photos have been
          cropped or resized.
        </p>
        <ul className="mt-12 max-w-3xl divide-y-2 divide-mist">
          {credits.map((c) => (
            <li key={c.url} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-8">
              <span>
                <a href={c.url} className="textlink text-green" target="_blank" rel="noopener noreferrer">
                  {c.photo}
                </a>{" "}
                by {c.by}
              </span>
              <a
                href={c.licenceUrl}
                className="shrink-0 text-moss hover:underline"
                target="_blank"
                rel="noopener noreferrer license"
              >
                {c.licence}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
