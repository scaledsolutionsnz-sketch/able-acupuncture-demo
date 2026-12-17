# Build report: Able Acupuncture demo

- Business: Able Acupuncture (Leon Jiang, Anna Deng), clinics in Ilam, Redwood and Kaiapoi.
- Built to `~/projects/scaled-crm/DEMO_BUILD_PROMPT.md` plus the QUEUE.md extras (hero pause/play button, noindex on every page).
- Replaces the earlier claude.ai artifact demo (https://claude.ai/artifact/6uqv6micvstDLxmPPtkbAq), reusing its verified copy.

## Design
- Template: BALANCED (health clinic). Full-bleed rotating hero, trust strip, 6 service cards, count-up stats, about split with accent corner tag, text-only team cards, reviews, leave-a-review banner, FAQ, contact, map, footer. Wave dividers and pop-in reveals.
- Palette: rust accent #a6380f (from their site's brand colour #ac3901), dark anchor #2a1a14, cream background #fffbf7, tint #f6e5da.
- Fonts: Young Serif (headings) + Instrument Sans (body). Not used by any recent build.

## Real assets
- Logo: their real logo (ink version on the light nav, white version in the dark footer), favicon and touch icon made from the logo mark.
- Copy: treatments, conditions, bios, ACC self-referral, NZASA membership, 15 years, pre-quake central city clinic, IVF three-month guidance: all from ableacupuncture.co.nz.
- Reviews: 3 real Google reviews from the Ilam listing (5.0 from 5). Emoji removed from one review; text otherwise verbatim.
- Team: real names and roles from their site. No photos: the only photos of Leon and Anna are 150px on their site (too small for HD), so the cards are text only and carry no "Example team" badge.
- Hours: not published anywhere, so no hours shown.

## Stock (Unsplash only)
- All photos are Unsplash stock (see `_build/photos/SOURCES.md`). No real business photos were usable at HD.
- Alt text describes what is shown and never claims it is their clinic. Terms page notes that some photos are stock.

## Images
- No upscaling needed: every original was 3200px+ on the long edge. Web versions made with `upscale-image` (downscale): hero 3840/1920/1080, everything else 1920/1080.
- Pregnancy photo (1457342813143) failed sharpness (1.8) and still failed after `--enhance` (1.9), so it was replaced with 1508943050604 (passes).
- WARN kept: `svc-cupping-1920.webp` (sharpness 4.9). Checked at full size: the front cup is sharp and the background blur is intentional depth of field.
- `check-site-images`: PASS (11 photos).

## Social
- Facebook: linked, https://www.facebook.com/p/Able-Acupuncture-100054284361384/ (confirmed: About text matches their site, banners show their clinic phone numbers).
- Instagram, TikTok, LinkedIn, YouTube: left out, none found.
- Leon's personal Facebook: deliberately not linked.

## Contact
- No forms. Free call 0800 222 788 plus each clinic's own number (tel: links), Gmail compose button built in JS (no raw email in the HTML), directions links per clinic, Google Map of the Ilam clinic.

## Checks
- No horizontal scroll at 375, 768 or 1440; all tap targets 44px or more; body text 17px.
- Hero rotation pauses under prefers-reduced-motion and has a pause/play button (aria-pressed).
