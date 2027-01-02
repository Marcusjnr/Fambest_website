import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TrackingChoice } from "@/components/tracking-choice";
import { site, telLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and tracking choices",
  description: "What FamBest records when you visit this website, why, and how to turn it off.",
};

const recorded = [
  "Which parts of the page you read, how long you stay on them and how far you scroll.",
  "What you tap, which questions you open, which dishes you look at, and any words you copy from the page.",
  "How you found us, for example an Instagram advert or a friend’s link.",
  "The country and city your internet connection points to, your language, the time where you are and the kind of phone or computer you use.",
  "If you order: how many kegs, the size in litres and the state you are in. We work out the state on your own phone.",
  "A replay of how the page moved on your screen. Everything you type is hidden in it.",
];

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" className="wrap pt-36 pb-24">
        <h1 className="text-h2 text-forest">Your visit, and what we record</h1>
        <p className="mt-6 max-w-2xl text-lead text-moss">
          We record how people use this website, so we can make it and our adverts better. You can turn
          that off here. The website works exactly the same without it, and you can still order.
        </p>

        <h2 className="mt-14 text-h3 text-forest">Your choice</h2>
        <TrackingChoice />

        <h2 className="mt-14 text-h3 text-forest">What we record</h2>
        <ul className="mt-5 max-w-2xl list-disc space-y-3 pl-5 text-moss marker:text-green">
          {recorded.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <h2 className="mt-14 text-h3 text-forest">What we never record</h2>
        <p className="mt-5 max-w-2xl text-moss">
          Your name, and the exact words you type in the order form. Those go only into the WhatsApp
          message, and you decide whether to send it.
        </p>

        <h2 className="mt-14 text-h3 text-forest">Why, and who holds it</h2>
        <p className="mt-5 max-w-2xl text-moss">
          FamBest is responsible for this. We use it to see what people care about, so we can make a
          better website and better adverts. It is kept for us by a company called Mixpanel, on computers
          in the European Union. To remember you between visits, Mixpanel saves a small file with a random
          number in your browser.
        </p>

        <h2 className="mt-14 text-h3 text-forest">How to stop it</h2>
        <p className="mt-5 max-w-2xl text-moss">
          Press “Turn recording off” above. Recording stops at once in this browser and the small file is
          removed. If your browser is set to “do not track”, recording is already off. If you have a question about your information, call{" "}
          <a href={telLink} className="textlink whitespace-nowrap text-green">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}
