# FamBest website

Marketing and ordering site for FamBest palm oil. Next.js (App Router), TypeScript, Tailwind CSS, Motion and Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where things live

| To change | Edit |
| --- | --- |
| Phone number, keg size, menu links | `src/lib/site.ts` |
| Page copy and the questions | `src/app/page.tsx` |
| Dishes and cooking tips | `src/components/kitchen.tsx` |
| Order form and WhatsApp message | `src/components/order.tsx` |
| Brand colours and type sizes | `src/app/globals.css` |
| Photos | `src/images` (keep the filename to swap one) |
| Photo credits | `src/lib/credits.ts` |

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) before going live, so share images and the sitemap use the right address.

Orders are not stored. The form opens WhatsApp with the message already written, addressed to the number in `site.ts`.

Some photos are licensed CC BY or CC BY-SA, which requires credit. If you keep those photos, keep the `/photo-credits` page.
