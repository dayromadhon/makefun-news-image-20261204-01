# The World Today — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/dayromadhon/makefun-news-image-20261204-01/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/dayromadhon/makefun-news-image-20261204-01/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A newspaper-style front page summing up the world's news of **Friday 4 December 2026** in one image, built for the [make.fun bounty](https://make.fun/bounty/news-image-20261204).

## What's on the page

- **Lead — Washington:** US senators grill Nvidia chief Jensen Huang for three hours over chips reaching China and an affair with an alleged Chinese spy; both parties call him a liar and threaten to subpoena Nvidia's board.
- **Geneva — Climate:** The UN weather agency warns the 2026–27 El Niño is the strongest since modern records began in 1950 and will peak in December–January. November was the first month ever more than 2°C above pre-industrial levels.
- **Kathmandu — Disaster:** Nepal formally declares 3,915 people missing since the August glacier floods dead, taking the toll to 5,366 — the country's worst disaster since the 2015 earthquake.
- **Gaza — Middle East:** The US commander of the International Stabilization Force says up to 500 foreign troops will deploy to Rafah within 60 days to disarm Hamas, after Israel approved a pilot deployment.
- **New Delhi — Politics:** India's Parliament passes bills giving women 33% of seats and raising the Lok Sabha to 850 seats; state ratification is still needed.
- **Ankara — Earthquake:** A magnitude 5.5 quake strikes Çorum province and is felt in the capital; houses damaged, no deaths reported.
- **Also today:** the UN's $2.8bn hunger appeal for the Horn of Africa, Gukesh's game-7 draw at the World Chess Championship, Norway's move to axe the Nobel Peace Prize committee chief, Germany's EV sales overtaking hybrids, South Korea's 2-million-EV target, a $350m ADB package for Bangladesh schools, Sweden's deeper ties with India, and the UK asylum-rules cost warning.

Every story was verified against reporting from 4 December 2026 (events of 3 December in the Americas are 4 December in Asia-Pacific time zones).

## How it was built

`page.html` is the front page: hand-written HTML/CSS with original drawn SVG artwork (chip, sun, mountains, helmet, parliament dome, seismograph) — no photographs, no AI-generated imagery. It was rendered with headless Chromium to a 1024×1024 PNG (`entry.png`). `main.ts` (Node 22, stdlib only) copies that image to the output directory, so both grader runs write identical bytes.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?ref=sf3mmt2f&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
