# Clarity

A small frontend study by Hirko Joba, built for the Frontend Engineer role at swerl.dev.
Independent concept, sample data, nothing leaves the browser.

Forty-eight things arrive in a morning stream. Four of them need a person. Clarity
shows those four, groups the other forty-four underneath with a plain reason for each call,
and lets you flip back to the raw stream to feel the difference.

## What is in it

- Signal view: the four items that need a person, each with why it surfaced
- Raw stream view: everything in arrival order, honestly exhausting
- Detail panel: click any item for its full context
- Search and source filters, with a calm empty state when nothing matches
- Done, Later today, Save, and Dismiss actions, with collapsed Done, Later today, and
  Saved sections below so the day leaves a record without crowding the screen
- Components view: the small reusable system underneath (buttons, status tags, search and
  filters, loading skeletons, empty state, feedback toast), all of it live in the demo
- Keyboard: j and k to move, d done, l later, s save, x dismiss, r raw and signal
- Loading skeletons you can replay, reduced-motion respected, responsive down to a phone

## Design decisions

- Quiet first. The product idea is giving people their attention back, so the interface
  stays calm: warm paper background, one accent colour, generous spacing, no badges
  shouting for attention.
- Reasons, not scores. Every surfaced item says in plain words why it surfaced, and every
  grouped item says why it did not. No fake machine learning, just honest rules over
  sample data.
- One component system. Cards, tags, buttons, chips, skeletons, and empty states are
  shared pieces, so a second product built on them would feel like the same family.
- The last 5%. Hover lift, leaving transitions, focus rings, an honest empty state when
  everything is done, and a search that admits when it has nothing to say.

## Running it

Built with React, TypeScript, and Vite. Run `npm install`, then `npm run dev`. `npm run build` produces the static site GitHub Pages serves.

## About me

Full-Stack Software Engineer based in Canada. Portfolio:
https://hirko-joba-s-portfolio-production.up.railway.app/ · LinkedIn:
https://www.linkedin.com/in/hirko-joba/
