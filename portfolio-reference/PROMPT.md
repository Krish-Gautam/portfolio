# Build my portfolio website

You are building a one-page portfolio for me, Krish Gautam. Recruiters will open it for about a minute. They should remember my name, see that I can build a full product, and find my email.

This is a new project. Ignore any earlier version.

## Read first, in this order

1. Open `portfolio-reference/prototype.html` in a browser and use all of it: scroll, drag the labels, turn the project cards over, move the slider, play the chess puzzle and aim test. Look at it at 1440 px and 390 px. **This is the design I approved. Match it, then make it better built.**
2. `portfolio-reference/CONTENT.md`: every word and fact.
3. `portfolio-reference/references/NOTES.md` and the images it lists.

Then tell me in under 15 lines what you will build and what is missing. Do not write code until I reply.

## What I do not want

- Illustrated scenes, landscapes, mascots or walking characters
- Particles, glowing blobs, glass cards, gradient text, custom cursors, loading screens, sound
- Small capital labels above headings, section numbers, skill percentage bars, sliding strips of logos
- The same fade-up on every section
- Any fact, number, quote or logo that is not in `CONTENT.md`

## The design

**Idea:** every product has a side people see and a side that makes it work. I build both. The project cards turn over to prove it.

**Colour**
| Name | Hex | Use |
|---|---|---|
| Charcoal | `#121110` | Page |
| Panel | `#1D1B1A` | Cards, menu |
| Bone | `#F7F3EF` | Main text |
| Ash | `#A39B95` | Secondary text |
| Orange | `#FF5A1F` | Disc, buttons, active state, contact section |
| Paper | `#F3EEEA` | Stack section only |

Text on orange is always dark `#171412`, never white.

**Type:** Archivo variable, one family, through `next/font` with the width axis. Headings: width 125, weight 800, tight spacing. Body: width 100, weight 450, 17 px or larger. Sentence case everywhere except my name in the hero.

**Shape:** 14 px corners on large cards, 7 to 10 px on small things. No shadows. No borders on cards.

## The page

1. **Menu.** Small floating bar at top centre: KG, Work, Stack, After hours, Contact me. On phones: KG and Contact me.
2. **Hero, one full screen.** Headline and button on the left. My cut-out portrait on an orange disc, right of centre. KRISH GAUTAM fills the full width at the bottom, in front of my chest, sized by measuring so it always fits exactly. On phones the name takes two lines. The disc and portrait move slightly apart with the mouse. Four labels can be dragged and thrown, and bounce off the edges. They never cover my face or the text.
3. **Who I am.** One large statement. Each word goes from blurred to sharp as you scroll. This effect appears only here.
4. **Work.** On desktop this section stays in place while you scroll through three projects. Names on the left, large card on the right. Clicking a name goes straight to it. A switch, "What people see" and "How it works", turns the card over in 3D.
   - Front: a real screenshot.
   - Vector back: a deadline slider from 30 to 360 days. Four phases with fractions 0.37, 0.21, 0.21, 0.21 rescale live. Day ranges must have no gaps or overlaps and must end on the chosen day. Label it as a sample plan.
   - BiScript and Innovation Cell back: the path of a request through four steps, lit one after another. Improve this from the prototype: let me press a "Send a request" button and watch it travel, and show one line about each step when it is selected.
   - On phones nothing sticks. The card is on top, and the names switch it.
5. **Stack.** Paper background, rounded top, so the page changes colour completely. Four rows. Choosing a skill dims the others and says which projects use it.
6. **After hours.** Four tiles of different sizes: a chess puzzle (`6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1`, answer Ra8#, with wrong moves answered kindly), a ten-target aim test that shows average time, One Piece on solid orange, Red Dead Redemption 2. Set the titles in type only. No artwork, logos or characters from them.
7. **Questions.** "Ask me anything": a box that searches my written answers and opens the best match, next to the list of questions. No AI and no network call. If nothing matches, offer my email.
8. **Contact.** Solid orange. "Let's build it." as large as it fits. My email in large type copies on click and says so. Then LinkedIn, GitHub, Résumé.

## Technical rules

- Next.js App Router, strict TypeScript, Tailwind CSS, `motion` (import from `motion/react`). No other UI or animation library. Page is static, ready for Vercel.
- All words live in one typed file, `src/content.ts`, made from `CONTENT.md`. Anything marked TODO is not rendered.
- If `public/portrait.png` is missing, use the plain silhouette from the prototype, without its "Placeholder figure" note, and remind me at the end of every phase.
- If `public/Krish-Gautam-Resume.pdf` is missing, render no résumé link. Never copy a résumé from elsewhere on my computer. Mine has my phone and roll number on it.
- Animate only `transform`, `opacity` and small `filter` changes. Stop loops when off screen. Never take over the scroll wheel.
- With reduced motion on: no parallax, no blur, no turning. Everything is still visible and usable.
- Everything works by keyboard, with a visible focus ring. The hidden side of a card cannot be focused. Dragging is never the only way to reach something.
- Body text contrast at least 4.5:1. Touch targets at least 44 px.
- No sideways scroll and no overlapping text at 360, 390, 768, 1024, 1440 and 1920 px, and at 1366 x 650, a short laptop screen.
- Do not call live services from Vector or BiScript. Demos use local sample data.
- Page title, description, share image and favicon included.

## Work in phases

Stop after each one, start the dev server, and show me screenshots at 1440 and 390 px. Wait for my OK.

1. **Setup and hero.** Project, colours, type, `content.ts`, a short `CLAUDE.md` with the rules above, menu, hero.
2. **Statement and work.** Including both sides of all three cards. Take fresh 1440 x 900 screenshots of my live sites at 2x. If a page shows an empty or error state, tell me and do not use it.
3. **Stack, after hours, questions, contact.**
4. **Polish.** Check every rule above at every size. Test the slider at 30, 31, 90, 217 and 360 days. Run Lighthouse on the production build and give me the real scores, even if they are low.

Before showing me a phase, put your screenshots next to `references/4-prototype` and fix what looks weaker than the prototype. List anything you could not do or did not test.
