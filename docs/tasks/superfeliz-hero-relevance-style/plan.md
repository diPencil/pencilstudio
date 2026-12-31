# SuperFeliz hero — exact replica of the Relevance AI hero

## Goal

Make the `/superfeliz` hero an exact replica of the Relevance AI hero archived on
21st Sites (`relevanceai.com`, section 01-section): same gradient, same type scale,
same spacing, same wave art, same sparks, same mascot placement. Only the copy and
the mascot asset are PENCIL's.

Revision note: the first pass kept PENCIL extras inside the hero and added a scrim and
a hollow headline line. The owner rejected that as "not the reference", so this plan
now targets the reference 1:1 and moves the PENCIL-only controls below the hero.

Reference:
<https://21st.dev/community/sites/relevanceai.com?section=01-section>
Replay inspected at
`https://assets.21st.dev/sites-v1/published/a5d7a76376f004091fa7b5ccb5d1879711098106b409379d7ff51557c523b6b3/01-section/preview.html?layout=section-v1`
(stylesheet and rendered markup were copied from that page, not approximated).

## Reference facts (copied, not guessed)

- `.hero`: `min-height:624px; overflow:hidden; color:#fff;`
  `background:linear-gradient(180deg,#1a1450,#2f2592,#4d40ec 40%,#8682ff,#b9b4ff 76%,#dcd9ff 90%,#f2efff)`.
- `.hero-copy`: `max-width:1200px; margin:auto; padding:40px 40px 0; gap:20px`,
  centred column.
- `h1`: `max-width:960px; font-size:clamp(48px,5vw,72px); line-height:1.1;
  font-weight:500; letter-spacing:-.045em; text-wrap:balance`.
- `p`: `max-width:600px; font-size:20px; line-height:1.5; color:#ffffffe0;
  text-wrap:balance`.
- `.hero-buttons`: `gap:10px; margin-top:6px`; each link `min-height:48px;
  padding:0 22px; border-radius:99px; font-size:15px; font-weight:600; color:#1a1450`.
  Primary `background:#fff`, hover `#e8e5ff`. Secondary `color:#fff; font-weight:500;
  background:#ffffff24; box-shadow:inset 0 0 0 1px #fff6; backdrop-filter:blur(8px)`,
  hover `#ffffff38`.
- Art: two `svg.landscape` layers, both `height:280px`, viewBox `0 0 1440 380`,
  `preserveAspectRatio="none"`; back layer = radial white glow + two lavender ridges,
  front layer = `#7a62e2` / `#4a39bd` / `#2a1f7c` ridges.
- Sparks: 8 white points at `bottom:124px`, `box-shadow:0 0 0 1px #685fff33,
  0 0 8px #685fff8c`, `animation:rise 5.6s steps(14) infinite`,
  `rise { 0%{opacity:0;translateY(0)} 20%{opacity:.95} 100%{opacity:0;translateY(-48px)} }`;
  positions `calc(50% ± Npx)`, sizes `6,4,8,4,4,6,4,6`, delays
  `0,-.7,-1.4,-2.1,-2.8,-3.5,-4.2,-4.9s`.
- Mascot: `128×128`, `left:50%; bottom:14px; translateX(-50%)`, wobble
  `rotate(±1.5deg) 7.5s ease-in-out` around `50% 100%`, plus a tilt cycle
  `11s cubic-bezier(.45,0,.25,1)`.
- Mobile `≤767px`: `.hero{min-height:0}`, copy `padding:40px 20px 196px`, gap 18px,
  h1 `clamp(40px,11vw,48px)/1.04`, p 17px, buttons column, `max-width:320px`.

## Mapping to PENCIL content

| Reference | Ours |
| --- | --- |
| Two-line headline | `One family.` / `Four minds.` — both solid white, no outline |
| Lede | `Pick your mind and jump into chat.` |
| `Read announcement` (white pill) | `Ask Feliz` → `/askfeliz` |
| `Explore Factories` (glass pill) | `Meet the family` → `#models` |
| Invent mascot | SuperFeliz mark, same box and motion |
| Relevance nav bar | not copied: the site's fixed `Header` already sits on top |

The reference hero holds no other content, so the PENCIL-only controls that used to
live inside the hero (breadcrumb, badges, model picker, active-model tagline, stats)
move to a slim strip directly below the hero, on the hero's final gradient colour
(`#f2efff`). Nothing is deleted; `Ask Feliz` stays in the hero as the primary action.

## Acceptance criteria

1. At 1000×700 the hero measures 624px tall, uses the exact reference gradient, and
   the headline/lede/buttons match the reference type scale, spacing and colours.
2. The wave SVGs, spark field and mascot box are the reference's own values.
3. Model picker still updates the tagline; `Ask Feliz` navigates to `/askfeliz`.
4. English and Arabic render, RTL mirrors, no horizontal overflow.
5. ESLint, scoped `tsc` and the governance gate pass; no new console errors.

## Steps

1. Rewrite `superfeliz-hero.module.css` with the reference values (removing the scrim
   and the hollow outline).
2. Rewrite `superfeliz-hero.tsx`: headline + lede + two pills + art, then the picker
   strip below.
3. Verify with DOM measurements at 1000px and 340px in both locales, then lint, type
   check and run the gate.
