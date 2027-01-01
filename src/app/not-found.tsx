import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap flex min-h-[70svh] flex-col items-start justify-center pt-28 pb-16">
        <h1 className="text-h2 text-forest">We can’t find that page.</h1>
        <p className="mt-5 max-w-md text-lead text-moss">
          The link may be old, or there may be a small mistake in it. The palm oil is still where you left it.
        </p>
        <Link href="/" className="btn mt-8 bg-green text-white hover:bg-forest">
          Go to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}
