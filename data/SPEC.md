# Chunk 30 – content spec

A Thai adult (working as a web developer in Bangkok, 20s–30s) wants to SPEAK and WRITE everyday English in 30 days.
Each day = 10 cards. A card shows a Thai sentence; the learner types the English. The point of each card is ONE chunk
(a 2–5 word phrase or idiom natives use all the time).

## File format

Write `data/weekN.js` exactly like this (plain JS, UTF-8):

```js
window.DAYS = window.DAYS || [];
window.DAYS.push(
  { day: 1, title: "ทักทาย ถามข่าว", items: [
    { th: "ช่วงนี้เป็นไงบ้าง", en: "How's it going?", alts: ["How are things?"], chunk: "how's it going", note: "ทักเพื่อนหรือเพื่อนร่วมงานทั่วไป" },
    ...10 items
  ]},
  ...
);
```

## Rules for every item

- `chunk`: 2–5 words, lowercase, very common in real spoken/texted US English (not textbook, not rare idioms,
  no "raining cats and dogs"). Each chunk appears once in the whole course: don't reuse another day's chunk.
- `en`: the full answer, natural casual US English, max 10 words, contains `chunk` verbatim (case-insensitive,
  apostrophes as plain `'`). Use contractions the way people talk (I'm, it's, don't).
- `alts`: 0–3 other natural answers a learner could reasonably type (other wording, with/without "just", "really",
  a different subject…). Each alt must also contain the chunk. Don't list trivial punctuation variants.
- `th`: how a Thai person would actually say this situation in Thai — natural spoken Thai, NOT a translation of the
  English. No ครับ/ค่ะ/คะ (gender-neutral). Clear enough that only one meaning fits, so the learner can guess the
  chunk. Short.
- `note`: one short Thai line: when/with whom to use it, or a trap Thai speakers fall into (e.g. "อย่าพูด I'm
  boring ถ้าหมายถึงเบื่อ"). Max ~60 characters.
- Order cards in a day from easier to harder. Sentences across a day should feel like real life (chat with a
  friend, Slack at work, café, airport…), not random.
- No names of real people, brands are fine only when generic (Grab, 7-Eleven ok).

Validate before finishing: 10 items per day, every `en` and every `alt` contains its `chunk`
(case-insensitive), the file parses with `node -e "global.window={};require('./data/weekN.js');console.log(window.DAYS.length)"`.

## Idiom lessons (week5.js, days 30–32)

Same format and rules; chunks are common US workplace/daily idioms (touch base, under the weather). Still no rare idioms.

Items may carry `also: ["by the way"]`: other forms of the chunk the checker accepts (used for chat abbreviations, which people say in full). Days 35–36 = chat abbreviations and workplace-safe slang.

Items may carry `short: "omw"`: the chat shorthand of the chunk, shown as "on my way (omw)" and accepted by the checker.

## Work lessons (week6.js, days 39–49)

Real daily workplace English for a Test Development engineer at an electronics manufacturer (switches, test stations, fixtures, yield, customer NPI meetings, production line), plus Slack chat, calls and small talk. Same rules.
