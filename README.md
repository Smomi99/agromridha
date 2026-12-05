# মৃধা এগ্রো ফার্ম — Next.js website

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run build
npm start
```

## Where to edit

| What | File |
|---|---|
| Fish list, video episodes, tips, social links, contact subjects | `lib/content.ts` |
| WhatsApp number (floating button, contact section, form) | `lib/content.ts` (`whatsapp`) |
| Colours, layout, fonts | `app/globals.css` |
| Page title / SEO description | `lib/content.ts` (`site`) and `app/layout.tsx` |
| Owner photo | `public/owner.jpg` |
| Section markup | `components/*.tsx` |

Video episodes are placeholders. Add a `url` to an episode in `lib/content.ts` to make its card link to the real video.
