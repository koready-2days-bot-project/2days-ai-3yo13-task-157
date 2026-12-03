# QA handoff note · Dev setup and data structure · v1

**Test link:** https://your-project.vercel.app (open on a phone‑sized screen)
**Repository:** https://github.com/your-org/lieferoo-demo
**Commit / tag:** abc1234
**Tested on:** iPhone Safari, Chrome mobile view 390×844

## How to test the core flow
1. Open the test link and you will see the English order screen.
2. Enter the address `10, Donggyo-ro 51-gil, Mapo-gu, Seoul` (or any address from `B1_sample_addresses.json`).
3. Optionally add a special request note.
4. Click **Proceed to rider view**.
5. The rider screen loads and shows the Korean road address, Korean lot‑number address, and the note (or “없음” if none).

## Built
- Feature: English order screen → stores data in localStorage.
- Feature: Rider screen → fetches sample address JSON, finds Korean fields, displays them.

## Not built (and why)
- Server‑side persistence – out of scope for a static demo.
- Full translation engine – out of scope, we rely on sample data.

## States handled
| State | Where | How to see it |
|---|---|---|
| Empty field | English screen | Submit without address → red message “Please enter an address.” |
| No search results | Rider screen | Enter an address not in the sample file → message “검색 결과가 없습니다.” |
| Wrong or incomplete address | Rider screen | Same as no results – shows the no‑result message |

## Known bugs
- None identified.

## Changes since the last version
- Initial version – no prior feedback.