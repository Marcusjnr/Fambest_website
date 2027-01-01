export const site = {
  name: "FamBest",
  tagline: "Quality you can bank on",
  phone: "+2348062618332",
  phoneDisplay: "+234 806 261 8332",
  kegLitres: 25,
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
};

export const telLink = `tel:${site.phone}`;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.phone.replace("+", "")}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/#our-oil", label: "Our palm oil" },
  { href: "/#how-we-make-it", label: "How we make it" },
  { href: "/#coming-next", label: "Coming next" },
  { href: "/#questions", label: "Questions" },
];
