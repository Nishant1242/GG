# Alvina’s Chai & a Little December Magic

A mobile-first interactive gift site (Next.js App Router, React, TypeScript, Tailwind v4, `motion`, `canvas-confetti`).
Alvina scans a QR code, plays a ~1-minute cartoon story about seven friends and one very popular chai, guesses her Secret Santa, picks her birthday month, and unwraps both gift cards.

## Local setup

```bash
npm install
npm run dev          # http://localhost:3000
```

With no `.env.local` the site runs in **preview mode**: the whole story works, gift cards are clearly labelled "Preview card", redemption buttons are disabled, and no gift link is ever served.

To test the real flow locally, copy `.env.example` to `.env.local`, fill it in, and open `http://localhost:3000/open/<INVITE_TOKEN>`.

Checks: `npm run typecheck` and `npm run build`.

## Character artwork

Save Alvina's cartoon as **`public/images/alvina.png`** (transparent PNG, ideally 800×1200 or similar; Next.js serves optimised AVIF/WebP automatically). The art is never stretched (`object-contain`). If your file has a different aspect ratio, update `character.width` / `character.height` in `config/story.ts`. Until the file exists a built-in stand-in is shown. The gentle bob, tilt and tap-bounce are applied to the whole image; add blinking/waving only if you have extra frames.

## Editing the content

| What | Where |
| --- | --- |
| All story text, suspects, charm notes, optional gift amounts (`giftAmounts`) | `config/story.ts` |
| Who the real Santa is, the reveal wording, closing message, birthday month | `config/reveal.server.ts` (server-only) |
| Colours | `@theme` block in `app/globals.css` |

Each friend's hair, skin and shirt colours are in `suspects` in `config/story.ts`.

## Environment variables (all server-only, none are `NEXT_PUBLIC_`)

| Name | Purpose |
| --- | --- |
| `SITE_URL` | Production URL, used by the QR script |
| `INVITE_TOKEN` | Secret in the private link `/open/<token>` |
| `SESSION_SECRET` | 16+ chars (use 32+), signs the HttpOnly session cookie |
| `AMAZON_GIFT_URL`, `SEPHORA_GIFT_URL` | Official `https://` eGift/redemption links |

### How access works

- `/open/<INVITE_TOKEN>` verifies the token (constant-time), sets a signed HttpOnly, SameSite=Lax (Secure in production) cookie, and redirects to `/`. A wrong token sets nothing.
- Without that cookie, `/` shows a "private link" screen and every `/api/*` route returns 401.
- The server decides everything sensitive: the Santa answer (only returned on a correct guess or after the third wrong one), the December check (sets a signed `bonus` flag), and the gift links. `Both` returns 403 until the bonus flag is set. Without the bonus, only one single gift can be unwrapped.
- Gift URLs are only returned in private mode and only if set to a valid `https` URL. They are held in memory in the browser and never written to localStorage.
- `localStorage` (`alvina-story-v1`) stores only story progress and which cards were unwrapped. If storage is blocked the story still works; it just won't resume.
- The site never says a card was redeemed: the retailer handles that.
- If `INVITE_TOKEN` is set but `SESSION_SECRET` is missing/short, nobody can enter (fail closed).

## Deploy to Vercel

1. Push to a Git repo and import it in Vercel (framework: Next.js, no build overrides).
2. Add the five environment variables above (Production; also Preview if you want to test there).
3. Deploy, then set `SITE_URL` to the production URL and redeploy if you changed it.
4. Test: open `https://<your-site>/open/<INVITE_TOKEN>` on your phone, play through, check both gift links.

Pages send `noindex` headers, generic titles and a generic social preview, so nothing reveals the sender before the reveal.

## QR code

```bash
npm run qr
```

Reads `SITE_URL` and `INVITE_TOKEN` from `.env.local` and writes **`private/invite-qr.png`** (1600 px, high error correction, quiet-zone margin). `private/` is git-ignored and is outside `public/`. Print it at 3 cm or larger and test-scan the printout. Suggested card copy:

> A little Christmas magic, just for you.
> Scan to unwrap your surprise.
> Your Secret Santa

Anyone holding the QR can open the site, so treat the card like the gift itself. To invalidate it, change `INVITE_TOKEN` (and `SESSION_SECRET` to sign out existing sessions) and redeploy.

## Notes

- The suspect order is as supplied; shuffle `suspects` in `config/story.ts` if you'd rather Nishant isn't first.
- Reduced-motion: Motion respects `prefers-reduced-motion` (transform animations off), snowfall and twinkles are hidden, and confetti is skipped. Sound is not used.
