import Image from "next/image";
import { Footer } from "@/components/footer";
import { Frond } from "@/components/frond";
import { Header } from "@/components/header";
import { Kitchen } from "@/components/kitchen";
import { OilBand } from "@/components/oil-band";
import { Order } from "@/components/order";
import family from "@/images/family.jpg";
import fruitDrum from "@/images/fruit-drum.jpg";
import fruitHands from "@/images/fruit-hands.jpg";
import groundnut from "@/images/groundnut.jpg";
import heroCook from "@/images/hero-cook.jpg";
import oilBowl from "@/images/oil-bowl.jpg";
import portrait from "@/images/portrait.jpg";
import rice from "@/images/rice.jpg";
import { site, telLink, whatsappLink } from "@/lib/site";

const questions = [
  {
    q: "How can I tell if palm oil is good?",
    a: "Smell it first. Good palm oil smells warm and a little earthy, never sour. Then taste a drop. It should not be bitter or leave something strange on your tongue. And be careful with oil that looks too bright, because colour is the easiest thing to fake.",
  },
  {
    q: "My oil has gone thick. Is it spoiled?",
    a: "No, it is fine. Palm oil gets thick when the weather is cool. Stand the keg somewhere warm for a while, or scoop what you need straight into the pot and watch it melt.",
  },
  {
    q: "How should I keep it at home?",
    a: "Close the cap well and keep the keg away from the sun and the cooker. Always use a clean, dry spoon. Water is no friend of palm oil.",
  },
  {
    q: "Do you have different sizes?",
    a: "Yes. Type the size you want in the order form on this page and it will come to us on WhatsApp with the rest of your order. If you are not sure how much your house needs, call us and we will talk it through.",
  },
  {
    q: "Will you deliver to me?",
    a: "Tell us where you are and we will give you a straight answer. If we can reach you, we will tell you the cost and the day. If we can’t, we will say so.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  telephone: site.phone,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header overGreen />
      <main id="main">
        {/* Hero */}
        <section data-section="hero" data-angle="family trust" className="relative isolate overflow-hidden bg-green text-white">
          <Frond sway={10} className="absolute -bottom-40 -left-40 -z-10 h-[30rem] rotate-[24deg] text-lime/25 max-xl:hidden" />
          <Frond sway={8} className="absolute -top-16 left-[24%] -z-10 h-[17rem] rotate-[165deg] text-lime/20 max-lg:hidden" />
          <Frond sway={9} className="absolute top-6 -right-20 -z-10 h-[20rem] -rotate-[24deg] text-lime/25 lg:hidden" />

          <div className="wrap flex flex-col justify-center pt-28 pb-10 lg:min-h-[min(100svh,60rem)] lg:pt-28 lg:pb-20">
            <div className="lg:w-[52%]">
              <h1 className="text-hero lg:text-[clamp(3rem,4.9vw,4.5rem)]">
                {["Palm oil we", "would feed our", "own children."].map((line, i) => (
                  <span key={line} className="hero-line" style={{ "--i": i } as React.CSSProperties}>
                    <span>{line} </span>
                  </span>
                ))}
              </h1>
              <div className="hero-after">
                <p className="mt-6 max-w-[27rem] text-lead lg:mt-8">
                  Pure red oil, pressed from ripe palm fruit. We don’t add dye, we don’t add
                  water, and we don’t sell what we wouldn’t cook with.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a href="#order" data-cta="order" className="btn bg-butter text-forest hover:bg-white">
                    Order palm oil
                  </a>
                  <a href="#how-we-make-it" data-cta="see how we make it" className="textlink text-lg">
                    See how we make it
                  </a>
                </div>
              </div>
            </div>
          </div>

          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <clipPath id="leaf-edge" clipPathUnits="objectBoundingBox">
              <path d="M.3 0C.08 .26 0 .62 .12 1H1V0Z" />
            </clipPath>
            <clipPath id="leaf-edge-top" clipPathUnits="objectBoundingBox">
              <path d="M0 .2C.3 .02 .66 -.02 1 .07V1H0Z" />
            </clipPath>
          </svg>
          <div className="hero-photo relative h-[46svh] min-h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%] 2xl:w-[48%]">
            <div className="absolute inset-0 [clip-path:url(#leaf-edge-top)] lg:[clip-path:url(#leaf-edge)]">
              <Image
                src={heroCook}
                alt="A woman in a white cap and pink top laughing over her shoulder as she cooks at the stove"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1536px) 48vw, (min-width: 1024px) 54vw, 100vw"
                placeholder="blur"
                className="object-cover object-[30%_30%] lg:object-[22%_50%]"
              />
            </div>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="hero-blade absolute inset-0 size-full overflow-visible max-lg:hidden"
              aria-hidden="true"
            >
              <path d="M30 0C8 26 0 62 12 100H7.5C-4 62 5 25 30 0Z" fill="#ffe282" />
            </svg>
          </div>
        </section>

        {/* Why it matters */}
        <section id="our-oil" data-section="why it matters" data-angle="fear of fake oil" className="wrap grid items-center gap-12 py-20 md:grid-cols-12 md:gap-8 lg:py-32">
          <div className="md:col-span-7 lg:col-span-6">
            <h2 className="text-h2 text-forest">Most of us have bought a bad one before.</h2>
            <div className="mt-7 max-w-xl space-y-5 text-lead text-moss">
              <p>
                It looked red and lovely in the bottle. Then you got home, heated it up, and the whole
                kitchen told you the truth.
              </p>
              <p>
                Some people put dye in tired oil so it looks fresh. Some stretch it with other things.
                You only find out when the soup is already on the fire.
              </p>
              <p className="font-semibold text-ink">
                We don’t think you should have to guess what is in your pot. So we sell palm oil,
                and the only thing in it is palm oil.
              </p>
            </div>
          </div>
          <div className="drift relative aspect-4/5 rounded-[2rem] md:col-span-5 lg:col-start-8">
            <Image
              src={portrait}
              alt="A woman in glasses and a bright headscarf, smiling"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              placeholder="blur"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </section>

        {/* The oil itself */}
        <section aria-labelledby="one-ingredient" data-section="one ingredient" data-angle="purity">
          <OilBand>
            <div className="wrap flex min-h-[46rem] items-end pt-72 pb-52 md:min-h-[52rem] md:items-center md:justify-end md:pt-28">
              <div className="md:w-[46%]">
                <h2 id="one-ingredient" className="text-hero">
                  One ingredient. Palm fruit.
                </h2>
                <p className="mt-6 max-w-md text-lead">
                  No dye. No water. No old oil hiding under the new one. What you see in the keg is what
                  came out of the fruit, and that is how it should be.
                </p>
              </div>
            </div>
          </OilBand>
        </section>

        {/* How it is made */}
        <section id="how-we-make-it" data-section="how we make it" data-angle="process and craft" className="wrap pt-12 pb-24 lg:pt-16 lg:pb-36">
          <h2 className="max-w-3xl text-h2 text-forest">Good oil takes patience. Here is how we do it.</h2>

          <ol className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
            <li className="lg:col-span-7">
              <div className="drift relative aspect-4/3 rounded-[2rem]">
                <Image
                  src={fruitHands}
                  alt="Two open hands holding ripe orange and red palm fruit"
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-7 text-h3 text-forest">First, we wait for the fruit</h3>
              <p className="mt-3 max-w-lg text-moss">
                Palm fruit tells you when it is ready. It turns deep orange and starts to fall by itself.
                Pick too early and you get very little oil. Leave it lying around and the oil turns sour.
                So we pay attention.
              </p>
            </li>
            <li className="lg:col-span-5 lg:pt-24">
              <div className="drift relative aspect-4/5 lg:aspect-square rounded-[2rem]">
                <Image
                  src={fruitDrum}
                  alt="A woman standing behind a large drum piled high with cooked palm fruit, palm trees behind her"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  placeholder="blur"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <h3 className="mt-7 text-h3 text-forest">Then we boil it and press it</h3>
              <p className="mt-3 max-w-lg text-moss">
                Boiling makes the fruit soft enough to give up its oil. Then we press. What runs out is
                thick and red, and it smells like somebody’s mother is in the kitchen.
              </p>
            </li>
            <li className="lg:col-span-9 lg:col-start-2 lg:mt-20 lg:grid lg:grid-cols-9 lg:items-center lg:gap-8">
              <div className="drift relative aspect-square rounded-[2rem] lg:col-span-4">
                <Image
                  src={oilBowl}
                  alt="Clear dark red palm oil resting in a white bowl"
                  fill
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <h3 className="mt-7 text-h3 text-forest lg:mt-0">Last, we let it rest</h3>
                <p className="mt-3 max-w-lg text-moss">
                  Fresh oil needs time to settle, so any water and bits of fruit can sink to the bottom.
                  Only the clean oil on top goes into your keg. Nobody enjoys waiting, but you can taste
                  it when someone skips this part.
                </p>
              </div>
            </li>
          </ol>
        </section>

        {/* Kitchen */}
        <section data-section="kitchen" data-angle="cooking and recipes" className="bg-butter">
          <div className="wrap py-20 lg:py-28">
            <Kitchen />
          </div>
        </section>

        {/* Our word */}
        <section data-section="our word" data-angle="promise to your children" className="bg-forest text-white lg:grid lg:grid-cols-12">
          <div className="relative aspect-5/4 lg:col-span-7 lg:aspect-auto lg:min-h-[46rem]">
            <Image
              src={family}
              alt="A mother and father with their two small children at a table full of food"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              placeholder="blur"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] py-16 lg:col-span-5 lg:py-20">
            <h2 className="text-h2">Somebody’s child is going to eat this.</h2>
            <p className="mt-6 max-w-md text-lead">
              That is the thought we carry to work. So these are the things you can hold us to.
            </p>
            <ul className="mt-9 max-w-md space-y-6 text-lead">
              <li>If it is not good enough for our own house, we will not sell it to yours.</li>
              <li>If something is wrong with your keg, call us and we will make it right.</li>
              <li>If we have run out, we will tell you. We won’t send you something else and hope you don’t notice.</li>
            </ul>
          </div>
        </section>

        {/* Coming next */}
        <section id="coming-next" data-section="coming next" data-angle="new products" className="wrap py-20 lg:py-32">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-forest">We started with palm oil. The rest of your kitchen is next.</h2>
            <p className="mt-6 max-w-2xl text-lead text-moss">
              We are a farm, and we want to grow and sell all kinds of food. But we would rather do one
              thing well and then move to the next. These two are on the way.
            </p>
          </div>
          <div className="mt-12 grid gap-14 md:grid-cols-12 md:gap-8 lg:mt-16">
            <article className="md:col-span-7">
              <div className="drift relative aspect-4/3 rounded-[2rem] md:aspect-auto md:h-[30rem]">
                <Image
                  src={rice}
                  alt="Cupped hands letting golden rice grain fall in the sun"
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-h3 text-forest">Rice</h3>
                <p className="rounded-full bg-orange px-3 pt-0.5 font-bold text-ink">Coming soon</p>
              </div>
              <p className="mt-3 max-w-md text-moss">
                Parboiled, clean and free of stones, so you can wash it once and get on with your day.
              </p>
              <a
                href={whatsappLink("Hello FamBest, please tell me when your rice is ready.")}
                data-interest="rice"
                target="_blank"
                rel="noopener noreferrer"
                className="textlink mt-4 inline-block text-green"
              >
                Tell me when rice is ready
              </a>
            </article>
            <article className="md:col-span-5">
              <div className="drift relative aspect-4/3 rounded-[2rem] md:aspect-auto md:h-[30rem]">
                <Image
                  src={groundnut}
                  alt="Two old measuring tins piled with groundnuts"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  placeholder="blur"
                  className="object-cover object-[42%_50%]"
                />
              </div>
              <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-h3 text-forest">Groundnut oil</h3>
                <p className="rounded-full bg-orange px-3 pt-0.5 font-bold text-ink">Coming soon</p>
              </div>
              <p className="mt-3 max-w-md text-moss">
                For frying plantain, akara and everything else the children keep asking for.
              </p>
              <a
                href={whatsappLink("Hello FamBest, please tell me when your groundnut oil is ready.")}
                data-interest="groundnut oil"
                target="_blank"
                rel="noopener noreferrer"
                className="textlink mt-4 inline-block text-green"
              >
                Tell me when groundnut oil is ready
              </a>
            </article>
          </div>
        </section>

        {/* Order */}
        <section id="order" data-section="order" data-angle="ordering is easy" className="relative isolate overflow-hidden bg-green text-white">
          <Frond sway={11} className="absolute -right-24 -bottom-24 -z-10 h-[34rem] -rotate-[20deg] text-lime/20" />
          <Order />
        </section>

        {/* Questions */}
        <section id="questions" data-section="questions" data-angle="buyer doubts" className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-4">
            <h2 className="text-h2 text-forest">Questions, answered plainly</h2>
            <p className="mt-5 max-w-sm text-moss">
              Is yours not here? Call{" "}
              <a href={telLink} className="textlink whitespace-nowrap text-green">
                {site.phoneDisplay}
              </a>{" "}
              and ask us.
            </p>
          </div>
          <div className="divide-y-2 divide-mist lg:col-span-7 lg:col-start-6">
            {questions.map(({ q, a }) => (
              <details key={q} className="qa" name="questions">
                <summary className="flex list-none items-center justify-between gap-6 py-6 font-display text-xl font-semibold text-forest sm:text-2xl">
                  {q}
                  <svg viewBox="0 0 20 20" className="qa-mark size-5 shrink-0 text-green" aria-hidden="true">
                    <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </summary>
                <p className="max-w-xl pb-7 text-moss">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
