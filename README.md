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
| Phone number, menu links | `src/lib/site.ts` |
| Page copy and the questions | `src/app/page.tsx` |
| Dishes and cooking tips | `src/components/kitchen.tsx` |
| Order form and WhatsApp message | `src/components/order.tsx` |
| Brand colours and type sizes | `src/app/globals.css` |
| Photos | `src/images` (keep the filename to swap one) |
| Photo credits | `src/lib/credits.ts` |
| What is tracked, and how | `src/lib/analytics.ts`, explained in `docs/analytics.md` |

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) before going live, so share images and the sitemap use the right address.

Orders are not stored. The form opens WhatsApp with the message already written, addressed to the number in `site.ts`.

Some photos are licensed CC BY or CC BY-SA, which requires credit. If you keep those photos, keep the `/photo-credits` page.

## Analytics

The site uses Mixpanel (EU). It is on for every visitor unless they turn it off on `/privacy` or their browser asks not to be tracked. The project token comes from `NEXT_PUBLIC_MIXPANEL_TOKEN`, set in Vercel for Production only. After changing it, deploy again. Without it nothing is tracked, which is the normal state on localhost and previews. To test locally, set it to a test project's token. When you change the words on the page, change `COPY_VERSION` in `src/lib/analytics.ts` too, so old and new copy can be compared.

If you add a section to the home page, give it `data-section` and `data-angle` so its reading time is measured.
