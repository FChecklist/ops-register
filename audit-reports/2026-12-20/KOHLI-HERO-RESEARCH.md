# P09 (rajatsir-site) - Kohli quote and photo research (read-only)

Project: P09 (rajatsir-site). Branch read: p09/release-1.4.6. Research only: no downloads, no edits, no contact.
Date of research: 2026-12-20.

## A. Quote attribution

Quote under check: "Coach helps to open up because you are under constant pressure, and have to discuss things with someone.."

**Result: NOT CONFIRMED.** No source found with this wording or a close paraphrase of it.

What I searched (three web searches, one extended): the exact sentence, "coach helps to open up", "discuss things with someone", and "constant pressure" with mental health and coach terms. None returned the sentence.

Related Kohli statements found (these are not the quote; do not publish them as the quote):

- CricTracker, "Imposter syndrome is always there" article. Fetched page shows "Updated 19 May 2026, 21:59 IST" and the quotes "They understood what I was feeling and genuinely took care of me mentally." and "You constantly feel like you're never good enough - that imposter syndrome is always there." Neither "open up" nor "discuss things with someone" appears in the fetched text. URL: https://www.crictracker.com/cricket-news/imposter-syndrome-is-always-there-virat-kohli-credits-rahul-dravid-vikram-rathour-for-helping-him-recover-mentally-1063/?amp=1
- Deccan Herald, "sessions with Paddy Upton helped Virat Kohli opens up on mental health issues" (article 2767121). The page returned HTTP 403, so its wording could not be checked. URL: https://www.deccanherald.com/sports/cricket/sessions-with-paddy-upton-helped-virat-kohli-opens-up-on-mental-health-issues-2767121
- Kohli has said he began opening up about his struggles only after stepping down from captaincy (reported in the search results above; source text not fetched).
- Kohli on feeling alone "in a room full of people" (2022 mental health remarks). Reported by Gulf News, The Quint, India TV and others. Search-result snippets only; the article texts were not fetched.

Conclusion: the quoted line is a paraphrase at best. Do not use it on the site as a Kohli quote unless the owner finds the original interview. If it is kept, it needs a verified source with the date and URL.

## B. Wikimedia Commons candidate photos

All items below are from Commons file pages fetched on 2026-12-20. Licence checks were done by reading each page. Re-check before use.

1. **File:Virat Kohli portrait.jpg**
   - URL: https://commons.wikimedia.org/wiki/File:Virat_Kohli_portrait.jpg
   - Author: Anand Anil (uploaded; current revision by Materialscientist, crop and levels, 27 April 2018)
   - Licence: Creative Commons Attribution-Share Alike 4.0 International (CC BY-SA 4.0). Page text: "This file is licensed under the Creative Commons Attribution-Share Alike 4.0 International license."
   - Attribution text: no suggested text on the page. Use: "Photo: Anand Anil, via Wikimedia Commons, CC BY-SA 4.0" with the file link, and mark it as modified if cropped.
   - Commercial use: yes, licence allows it. Share-alike applies to derivatives.
   - Dimensions: 1,899 x 2,012 px, 635 KB, JPEG. Suitable for a hero after resizing.
   - Portrait check: the page does not say head-and-shoulders. Categories include "Men smiling while standing in cricket", so it may be a full or waist-up shot. Look at it before use.
   - Notice on page: a personality-rights warning says the person shown may have rights that restrict some re-uses.

2. **File:Virat Kohli June 2016 (cropped).jpg**
   - URL: https://commons.wikimedia.org/wiki/File:Virat_Kohli_June_2016_(cropped).jpg
   - Author: Bollywood Hungama (formerly IndiaFM). Source: https://www.bollywoodhungama.com/more/photos/view/stills/parties-and-events/id/20216119
   - Licence: Creative Commons Attribution 3.0 Unported (CC BY 3.0).
   - Attribution text: "Bollywood Hungama," with a link to the source page, per the page.
   - Commercial use: CC BY 3.0 allows it, but the page carries a Bollywood Hungama permission notice that is narrower (photos of a party or event in India, by their photographer). Confirm the permission before use.
   - Dimensions: 227 x 283 px. Too small for a hero; only usable as a thumbnail.
   - Personality-rights warning on the page.

3. **File:Viratkohli.jpg** (not recommended)
   - URL: https://commons.wikimedia.org/wiki/File:Viratkohli.jpg
   - Author: Bollywood Hungama (uploader comment "Author = indiafm"). Licence CC BY 3.0 Unported. Dimensions 352 x 394 px, which is too small for a hero.

Other Commons results seen in search (not fetched, licences unverified): "Captain Kohli (51821389332).jpg", "Virat Kohli batting 2013.jpg", "Virat Kohli after his century at Trent Bridge (cropped).jpg", "Virat Kohli January 2015.jpg". Check each page before use.

**Recommendation for photo:** item 1 is the best candidate for a hero (size and licence). Check it is a head-and-shoulders crop first; if not, crop it and keep the CC BY-SA attribution in the caption or footer.

**Legal note (plain):** a Creative Commons licence grants copyright permission from the photographer. It does NOT grant personality or publicity rights. Using a real person's face and name in a way that suggests endorsement or association (for example, a quote block that implies Kohli backs this coach) can create legal exposure in India and elsewhere, whatever the photo licence. Get legal advice before publishing a Kohli photo or quote on a commercial site. The safest route is to not use a Kohli photo or quote at all unless the owner has written permission.

## C. Repo hero (branch p09/release-1.4.6)

Files read through the GitHub API:

- `src/pages/HomeSimple.tsx` (178 lines)
- `src/components/Img.tsx` (34 lines)
- `src/content/images.gen.ts` (generated, "Do not edit")
- `src/styles.css` (hero rules at lines 78 to 87)

Hero structure, `src/pages/HomeSimple.tsx`:

- Hero section open: line 19 (`<section className="hero" id="top">`), closed line 48.
- Text column `hero-text`: lines 21-38. Eyebrow line 22 ("Rajat Agarwal, known as Rajat Sir"). H1 lines 23-25. Lead text lines 26-27. Offer card lines 28-37 (heading, offer paragraph, CTA button, small line on line 36 "Book your discussion.").
- Photo column `hero-photo`: lines 39-46. Image component at line 41: `<Img name="rajat" alt="Rajat Agarwal, known as Rajat Sir, Startup Coach" priority sizes="(max-width: 760px) 80vw, 440px" />`. Caption lines 42-45.
- The hero image is the owner's own photo (`rajat`), not a Kohli photo. Line 40 comments that it is used exactly as supplied: no crop, filter or overlay.

Image handling, `src/components/Img.tsx` and `src/content/images.gen.ts`:

- `rajat` entry in `images.gen.ts`: intrinsic 960 x 1148 px, widths 480, 640, 960.
- `Img.tsx` lines 13-32 render a `<picture>` with AVIF source then WebP source, each with a srcset of `/img/rajat-{w}.{ext}`. Fallback `<img>` uses `/img/rajat-960.webp`, with explicit width and height (no layout shift). `priority` sets eager loading and `fetchpriority=high`.
- Files exist in `public/img/`: `rajat-480`, `rajat-640`, `rajat-960` in both .avif and .webp, plus `rajat-photo-480` (.avif/.webp).

CSS, `src/styles.css`:

- Line 78: `.hero` (gradient background, padding 28px top, 24px bottom).
- Line 79: `.hero-in` grid, gap 24px, align-items end.
- Line 80: `.hero-text` padding-bottom 24px.
- Line 83: `.hero-photo` width 100%, max-width 440px, centred.
- Line 84: `.hero-photo img` width 100%, height auto.
- Line 85-87: `.photo-caption` and its children.
- Small-text class: line 44 `.small` (font-size .92rem, muted colour). Line 47 `.lead` (1.2rem). Line 48 `.quote` (Rajdhani 600 1.4rem, teal, saffron left border). Line 49 `.note` (font .95rem, pale orange box, radius 10px). A `.note` box already exists and is usable for a disclaimer.
- Approach: plain CSS with custom properties (`--saffron`, `--teal-dark`, `--muted`, etc.) at the top of `styles.css`. No CSS framework. Fonts are Rajdhani (headings) and Rubik (body).

## Recommendation

1. Do not publish the Kohli quote as a quote. It is not confirmed, and the closest material found is unrelated wording. Remove it from the plan unless the owner supplies the original source.
2. If a Kohli image is still wanted, use Commons file 1 (Virat Kohli portrait.jpg, CC BY-SA 4.0). First confirm the crop is head-and-shoulders. Add the attribution in the caption or footer. Do not place it in the hero with the owner's photo, because line 40 of HomeSimple.tsx says the owner's photo must stay uncropped and alone.
3. Any quote block with a small-font disclaimer can reuse the existing `.note` class (styles.css line 49) with `.small` (line 44) for the disclaimer text. Place it after the `hero-text` offer card, around `HomeSimple.tsx` line 37.
4. Get a legal check on personality and publicity rights before publishing any Kohli name, photo or quote on a commercial site. A copyright licence does not cover this.
5. Not done here: no image downloads, no edits, no registry or repo changes. The `ops-register` version records were not updated because this was research only.
