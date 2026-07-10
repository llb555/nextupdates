# Daily article brief — 2026-06-29

Site: **Nextupdates Games** (nextupdates.org)
Category: **industry**
Slug: `nextupdates-game-cdn-split-2026-06`
Title hint: Main Site vs Game CDN: How Nextupdates Games Keeps Loads Fast
Angle: Portal on nextupdates.org with embeds on games.nextupdates.org; practical expectations for first load.

## Sample games (use real names only from this list)
- Adorable water thief
- Jump the ladder
- Frantic tree planting
- Romance in Rome
- Pick up the money
- Evolutionary history2048
- Golf Garden
- Confectionery Cupid
- Hit Pikachu
- Go to travel together

## Requirements
1. Write complete article JSON (see content/articles/example.article.json).
2. **Humanize** with `npx openskills read humanizer` — mandatory.
3. One **unique** Pexels/Unsplash cover; verify URL returns 200.
4. Family-safe only — no blood, violence, porn, weapons-focused imagery.
5. Excerpt ≤ 160 characters.
6. Set `publishedAt` and `updatedAt` to **2026-06-29** (no future dates).
7. Include closing CTA: "Try it on Nextupdates Games today" mentioning nextupdates.org.

## Output
Save to: `content/articles/queue/nextupdates-game-cdn-split-2026-06.json`

Then register:
```bash
node scripts/article-pipeline/daily-article.mjs register --slug=nextupdates-game-cdn-split-2026-06
```
