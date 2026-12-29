# เจ๊เป็นหนี้ (Je Jik in Debt)

Money basics in Thai, played month by month. The debt is a goose, and he grows with it. You split what is left of the hen's pay: which debt first, how much to keep, and whether she gets a day out.

**Play:** https://thiraphat-ps-dev.github.io/je-pen-ni/

- 8 chapters: compound interest, minimum payments, which debt first, an emergency fund, needs and wants, flat rates, saving first, and a full year
- Each chapter starts with a guess and ends with what would have happened on minimum payments
- Leave no room for fun and she goes shopping at two in the morning
- Endless mode: how many months before the goose moves in

The interest caps and the 8% card minimum were checked in December 2026. The people, prices and income are invented, and this is a lesson in the basics, not personal financial advice.

No build step: open `index.html`. All the sums are pure functions in `money.js`; `node check.mjs` plays every chapter and proves each goal can be reached with a sensible plan and missed with a careless one. `kit.js` and `kit.css` are the frame shared with its sister sites.
