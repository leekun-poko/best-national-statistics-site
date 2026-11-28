# best-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/leekun-poko/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/leekun-poko/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Japan in Numbers** — a national statistics site that reads like a modern yearbook. One country, four chapters: **People** (123.80 million residents, 29.3% of them aged 65 or over, births below 700,000 for the first time since 1899, the ten largest prefectures), **Economy** (the world's 4th-largest GDP at $4.19 trillion, a record 67.81 million people in work, inflation back at 2.7%), **Land & Life** (a 377,975 km² forested archipelago, life expectancy of 87.13 years for women and 81.09 for men, 36.87 million visitors in a record year), and **Sources** — a searchable register naming the official survey behind every single figure. All charts are drawn in the browser as SVG from the data file; every control works (the century-of-population chart switches between totals and change, the prefecture chart re-sorts, the source register filters as you type). Static files only, no network requests, designed for a desktop screen and a phone alike. Every figure is a real published statistic from the Statistics Bureau of Japan, the Cabinet Office, the Ministry of Health, Labour and Welfare, and the other official publishers listed in the Sources chapter.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
# hand it in / build the dossier:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=qp6hze5p&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
