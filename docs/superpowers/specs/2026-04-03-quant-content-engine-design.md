# Quant Trading Content Engine — Design Spec

**Date:** 2026-04-03
**Status:** Draft — awaiting user approval

---

## 1. Overview

A weekly content engine for producing trading/quant education content across LinkedIn, Instagram, and YouTube. One deep topic per week, sliced into platform-specific formats — all visuals generated via Remotion.

**Positioning:** Builder + educator. A quant developer who builds trading systems, teaching concepts by showing how real systems work. References open-source tools (QuantConnect, LEAN, Python) — no product plugs.

**Target audience:** Retail traders learning tech + developers learning finance. Content bridges both worlds.

---

## 2. Content Strategy

### 2.1 Theme Weeks

Each week covers one topic from beginner to intermediate depth. Topics are grouped into themed weeks (not months) to keep momentum.

**First 8 theme weeks:**

| Week | Theme | Nostalgic Hook | Real-World Angle |
|------|-------|---------------|-----------------|
| 1 | What is a Stock & Exchange | "Remember trading Pokemon cards at school? That was a market." | How electronic exchanges match buyers and sellers |
| 2 | Orders & Order Types | "Telling your mom 'buy Parle-G, but only if under 20 rupees' — that's a limit order." | Why order type matters more than the stock you pick |
| 3 | Charts & Candlesticks | "Your mom tracked gold prices in a diary. That diary was a chart." | What OHLCV data actually contains |
| 4 | Indicators (SMA, ATR, RSI) | "Your report card averaged marks across 5 subjects. That's a moving average." | Building an ATR indicator from scratch in Python |
| 5 | Risk & Stop-Losses | "You never went all-in on one gully cricket bet. That's risk management." | The math behind trailing stops and chandelier exits |
| 6 | Leverage & Margin | "Friends pooled money for a bigger Diwali cracker box. When it went wrong, everyone lost." | The 1-lakh-to-5-lakh calculation |
| 7 | What is Backtesting | "Re-reading the exam paper after results — 'if I'd picked option B...' That's backtesting." | What runs inside a backtesting engine |
| 8 | Algorithms & Frameworks | "Your dabba-wala delivers 200K lunches daily with zero errors. That's an algorithm." | The alpha, portfolio, execution pipeline |

Hooks are rooted in shared Indian childhood/household experiences for instant relatability.

### 2.2 Weekly Production Cycle

| Day | Task |
|-----|------|
| Monday | Pick theme + write the deep piece (article/video script) |
| Tuesday/Wednesday | Produce LinkedIn post (text + dark infographic) |
| Thursday | Produce Instagram carousel + reel |
| Friday | Produce YouTube video (long-form) + short + thumbnail |
| Weekend | Buffer / batch next week's research |

### 2.3 Platform-Specific Formats

From one deep piece per week, 5 assets are generated:

1. **LinkedIn post** — text (you write) + dark infographic (Remotion)
2. **Instagram carousel** — 5-7 bold/punchy slides (Remotion)
3. **Instagram Reel / YouTube Short** — 30-60 sec vertical video (Remotion)
4. **YouTube long-form** — 5-10 min animated explainer (Remotion)
5. **YouTube thumbnail** — clean/minimal (Remotion)

---

## 3. Visual Identity

### 3.1 Shared Color Palette

All platforms use the same base palette, applied at different intensities:

| Token | Hex | Usage |
|-------|-----|-------|
| bg-deep | #0a0f1a | LinkedIn/video dark backgrounds |
| bg-card | #111827 | Cards, code blocks |
| border | #1e293b | Subtle dividers |
| accent | #6366f1 | Brand signature — labels, highlights |
| green | #22c55e | Profits, positive results |
| red | #ef4444 | Losses, danger, warnings |
| yellow | #eab308 | Attention, key numbers |
| blue | #3b82f6 | Informational, comparisons |
| text-primary | #f1f5f9 | Main text on dark |
| text-secondary | #94a3b8 | Supporting text |
| text-muted | #64748b | Labels, footnotes |

### 3.2 Per-Platform Application

**LinkedIn — Dark + Technical**
- Dark backgrounds, monospace for numbers, data tables, code snippets
- Professional but distinctive. Data-heavy.

**Instagram — Bold + Punchy**
- Gradient backgrounds (navy to deep blue), oversized text, bright accent colors
- Scroll-stopping first slide. Swipeable.

**YouTube Thumbnails — Clean + Minimal**
- White backgrounds, big bold title text, one visual anchor
- Pops against YouTube's dark UI.

**YouTube Videos — Mixed per act**
- Dark backgrounds for all acts, visual style shifts between animated slides, whiteboard, and code+visual.

---

## 4. Static Asset Templates (Remotion Stills)

### 4.1 LinkedIn Infographic (1080x1350)

5-zone vertical layout:

1. **Header** — theme label (indigo), two-line title, hook in yellow
2. **Setup Card** — scenario/analogy context with key numbers
3. **Data Table** — comparison columns with color-coded results (the meat)
4. **Callout Box** — amber background, "what nobody tells you" bullets
5. **Footer** — italic one-line takeaway

### 4.2 Instagram Carousel (1080x1080, 5-7 slides)

Each slide is a separate Remotion `Still`:

| Slide | Purpose | Style |
|-------|---------|-------|
| 1 | Hook | Big bold text, gradient bg, "Swipe" CTA |
| 2 | The Analogy | Concept explained simply |
| 3 | Big Number | One stat that makes it real |
| 4 | The Math | Monospace calculations, proof |
| 5 | Takeaway + CTA | One-liner + "Follow for more" |
| 6-7 (optional) | Comparison table | For versus-style topics |

### 4.3 YouTube Thumbnail (1280x720)

Split layout:
- **Left (60%):** Big 2-3 word title (max 2 lines) + subtitle with nostalgic angle
- **Right (40%):** One visual anchor — chart snippet, big number, or icon
- Red accent for urgency. White background.

---

## 5. Video Templates (Remotion Compositions)

### 5.1 YouTube Long-Form (5-10 min, 1920x1080)

5-act structure, each act uses a different visual language:

| Act | Duration | Visual Style | Content |
|-----|----------|-------------|---------|
| 1. The Hook | 0:00-0:30 | Animated Slides | Nostalgic opener, big text flying in word by word |
| 2. The Analogy | 0:30-2:30 | Whiteboard | Concepts drawn on dark bg, arrows, flow diagrams building step by step |
| 3. How It Works | 2:30-5:00 | Animated Slides | Charts building bar by bar, numbers counting up, tables animating row by row |
| 4. Real-World Angle | 5:00-8:00 | Code + Visual | Split screen — Python code typing left, chart updating right |
| 5. Takeaway | 8:00-9:00 | Animated Slides | Bold one-liner, 3-point recap, next week teaser, subscribe CTA |

Voiceover is recorded separately and synced. Remotion handles all visuals.

### 5.2 Short-Form Reels/Shorts (30-60 sec, 1080x1920 vertical)

Two types:

**Type A — Cut from long-form:**
- 0:00-0:05 — Hook (from Act 1)
- 0:05-0:40 — Best segment from Act 2 or 3
- 0:40-0:55 — Punchline + CTA ("Full video linked")

**Type B — Standalone micro-concept:**
- 0:00-0:05 — Pattern interrupt ("Most traders don't know this...")
- 0:05-0:45 — One concept, rapid whiteboard or animated build
- 0:45-0:55 — The twist / "but here's the thing" + follow CTA

---

## 6. Scene Component Library

Reusable Remotion components that compose into any video or still:

### 6.1 Animated Slides
- `TextReveal` — words/lines fly in with timing control
- `NumberCounter` — animates from 0 to target number
- `ChartBuild` — bars/candles appear one by one
- `ComparisonTable` — rows slide in sequentially, color-coded
- `BigStat` — single large number with label underneath

### 6.2 Whiteboard
- `DrawArrow` — animated arrow between two points
- `DrawBox` — box appears and optionally fills with color
- `FlowDiagram` — nodes and edges build step by step
- `AnnotatedLabel` — text with handwritten/sketch feel
- `ConnectNodes` — animated lines between elements

### 6.3 Code + Visual
- `CodeTyper` — line-by-line code typing with cursor
- `SplitScreen` — left/right panel layout
- `TerminalOutput` — result text appearing after code runs
- `SyntaxHighlight` — Python/JS keyword coloring
- `LiveChart` — chart that updates as code "executes"

### 6.4 Shared
- `TopicHeader` — week number + theme banner
- `TransitionWipe` — between acts (fade/slide/cut)
- `ProgressBar` — thin bar showing video progress
- `CallToAction` — subscribe/follow end card
- `BrandWatermark` — subtle corner logo/mark

---

## 7. Data Flow — Week Config to Assets

```
content/week1.json
    |
    ├─→ LinkedInInfoGraphic composition  →  output/week1/linkedin.png
    ├─→ InstaCarousel composition        →  output/week1/insta-1.png ... insta-7.png
    ├─→ InstaReel composition            →  output/week1/reel.mp4
    ├─→ YoutubeLongForm composition      →  output/week1/youtube.mp4
    ├─→ YoutubeShort composition         →  output/week1/short.mp4
    └─→ YoutubeThumbnail composition     →  output/week1/thumbnail.png
```

### 7.1 Week Config Schema

```json
{
  "week": 1,
  "theme": "What is a Stock & Exchange",
  "themeLabel": "MARKET BASICS",
  "hook": "Remember trading Pokemon cards at school? You didn't know it, but that was a market.",
  "hookTitleLine1": "Pokemon Cards.",
  "hookTitleLine2": "Stock Exchange.",
  "subtitle": "Same thing, different scale.",
  "keyNumbers": [
    { "value": "5000+", "label": "stocks listed on NSE" },
    { "value": "7.5L Cr", "label": "daily trading volume" }
  ],
  "sections": [
    {
      "act": "analogy",
      "title": "The Pokemon Card Market",
      "points": [
        "You had cards. Your friend wanted them.",
        "You agreed on a price. You swapped.",
        "That's a trade. The playground was the exchange."
      ]
    },
    {
      "act": "howItWorks",
      "title": "How a Real Exchange Works",
      "comparison": {
        "columnA": "Pokemon Playground",
        "columnB": "NSE",
        "rows": [
          { "label": "What's traded", "a": "Cards", "b": "Shares" },
          { "label": "Where", "a": "School ground", "b": "Electronic order book" },
          { "label": "Price discovery", "a": "Negotiation", "b": "Bid-ask matching" },
          { "label": "Settlement", "a": "Instant swap", "b": "T+1 (next day)" }
        ]
      }
    },
    {
      "act": "realWorld",
      "title": "Inside an Order Book",
      "codeSnippet": "import pandas as pd\n\norder_book = {\n    'bids': [(2495, 100), (2490, 250)],\n    'asks': [(2500, 150), (2505, 200)]\n}\n\n# Best bid meets best ask = trade\nif order_book['bids'][0][0] >= order_book['asks'][0][0]:\n    print('Trade executed!')",
      "codeOutput": "Trade executed!"
    }
  ],
  "callout": {
    "title": "What they don't teach in school",
    "points": [
      "NSE processes 50,000+ orders per second",
      "Your order reaches the exchange in <10 milliseconds",
      "The 'price' you see is just the last traded price — not a fixed number"
    ]
  },
  "takeaway": "A stock exchange is just a playground where grown-ups trade ownership instead of Pokemon cards. The rules are fancier, but the idea is identical.",
  "nextWeek": "Orders & Order Types — your mom was placing limit orders at the grocery store"
}
```

### 7.2 Render Commands

```bash
# Generate all assets for a week
npx remotion still LinkedInPost --props=content/week1.json --output=output/week1/linkedin.png
npx remotion still InstaCarousel --props=content/week1.json --output=output/week1/insta.png
# InstaCarousel renders all slides as insta-1.png through insta-N.png via render-week.sh loop
npx remotion still YoutubeThumbnail --props=content/week1.json --output=output/week1/thumbnail.png
npx remotion render YoutubeLongForm --props=content/week1.json --output=output/week1/youtube.mp4
npx remotion render YoutubeShort --props=content/week1.json --output=output/week1/short.mp4
npx remotion render InstaReel --props=content/week1.json --output=output/week1/reel.mp4
```

A `render-week.sh` script wraps all of these into a single command: `./render-week.sh 1`

---

## 8. Project Structure

```
linkedin-visuals/
├── content/                    # Weekly configs
│   ├── week1.json
│   ├── week2.json
│   └── ...
├── src/
│   ├── templates/              # Platform-specific compositions
│   │   ├── LinkedInInfoGraphic.tsx
│   │   ├── InstaCarousel.tsx
│   │   ├── InstaReel.tsx
│   │   ├── YoutubeLongForm.tsx
│   │   ├── YoutubeShort.tsx
│   │   └── YoutubeThumbnail.tsx
│   ├── scenes/                 # Visual style components
│   │   ├── animated/           # TextReveal, NumberCounter, ChartBuild, etc.
│   │   ├── whiteboard/         # DrawArrow, DrawBox, FlowDiagram, etc.
│   │   ├── code/               # CodeTyper, SplitScreen, SyntaxHighlight, etc.
│   │   └── shared/             # TopicHeader, TransitionWipe, ProgressBar, etc.
│   ├── theme/                  # Colors, fonts, spacing constants
│   │   └── colors.ts
│   └── Root.tsx                # Registers all compositions
├── output/                     # Generated assets per week
│   ├── week1/
│   ├── week2/
│   └── ...
├── posts/                      # Post text drafts (markdown)
│   ├── week1-linkedin.md
│   ├── week1-youtube-script.md
│   └── ...
├── render-week.sh              # One command to render all assets for a week
└── package.json
```

---

## 9. What's NOT In Scope (Phase 1)

- Content calendar/tracker (Approach C — added later if needed)
- Automated posting to platforms (manual copy-paste for now)
- Analytics/performance tracking
- Voiceover generation (recorded separately by you)
- Background music (added in post-production if desired)
- Face/camera overlay (fully animated, no camera)

---

## 10. Success Criteria

- Week 1 content (all 5 assets) can be generated from a single JSON config + render command
- Templates are reusable — week 2 requires only a new JSON file, no code changes
- Visual output matches the brand identity per platform (dark/technical, bold/punchy, clean/minimal)
- One person (you) can produce a full week's content in under 6-8 hours including writing
