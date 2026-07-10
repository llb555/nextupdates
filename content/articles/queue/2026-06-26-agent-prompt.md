# Daily article brief — 2026-06-26

Site: **Nextupdates Games** (nextupdates.org)
Category: **guides**
Slug: `nextupdates-editors-choice-how-we-pick-2026-06`
Title hint: How Editor's Choice Articles Get Picked on Nextupdates Games
Angle: Editorial standards: on-theme guides, family-safe tone, and catalog tie-ins readers can try instantly.

## Sample games (use real names only from this list)
- Speed every day
- Street basketball
- Challenge memory
- fastest brain
- Car Go Go Go
- Dynamic vision
- Let yourself have a villa
- Candy crushed world
- Teddy threw grenades
- Ninja Assault

## Requirements
1. Write complete article JSON (see content/articles/example.article.json).
2. **Humanize** with `npx openskills read humanizer` — mandatory.
3. One **unique** Pexels/Unsplash cover; verify URL returns 200.
4. Family-safe only — no blood, violence, porn, weapons-focused imagery.
5. Excerpt ≤ 160 characters.
6. Set `publishedAt` and `updatedAt` to **2026-06-26** (no future dates).
7. Include closing CTA: "Try it on Nextupdates Games today" mentioning nextupdates.org.

## Output
Save to: `content/articles/queue/nextupdates-editors-choice-how-we-pick-2026-06.json`

Then register:
```bash
node scripts/article-pipeline/daily-article.mjs register --slug=nextupdates-editors-choice-how-we-pick-2026-06
```
