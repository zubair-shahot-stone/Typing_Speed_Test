# PulseType

PulseType is a lightweight, browser-based typing speed test with a clean dark/light UI. It measures typing speed and accuracy in real time and shows a results summary with a WPM-over-time chart.

## Features

- **Modes**
  - `time` — type for a fixed duration (15 / 30 / 60 / 120 seconds)
  - `words` — type a fixed number of words (10 / 25 / 50 / 100)
  - `quote` — type a random quote
- **Test options**
  - Punctuation toggle
  - Numbers toggle
- **Live feedback**
  - WPM (words per minute)
  - Accuracy (%)
  - Timer / words-left counter
  - Progress bar
  - Caret and per-character correctness highlighting (correct / incorrect / extra)
- **Results screen**
  - WPM and Raw WPM
  - Accuracy
  - Character breakdown: `correct / incorrect / extra / missed`
  - Consistency score
  - Elapsed time and mode
  - WPM-over-time chart (canvas)
  - Personal-best indicator (saved when accuracy is at least 80%)
- **Quality-of-life**
  - Dark/light theme toggle
  - Settings and personal best saved in `localStorage`
  - `Tab + Enter` quick restart
  - Click/focus overlay and paste protection
  - Responsive layout for desktop and mobile

## Project Structure

```text
.
├── index.html    # App markup and page structure
├── styles.css    # Visual design, layout, themes, responsive styles
├── script.js     # Test logic, rendering, metrics, chart, persistence
├── logo.svg      # Full PulseType wordmark/logo
├── favicon.svg   # Browser favicon/app icon
└── README.md     # Project documentation
```

## How to Run

No build step or dependencies are required.

1. Open `index.html` directly in a browser, **or**
2. Serve the folder locally (recommended):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## How It Works

### Test flow
- A word/quote set is generated based on the selected mode and options.
- The test starts on the first keystroke.
- Input is compared character-by-character against the target text.
- The test ends when:
  - the timer reaches zero (`time` mode), or
  - the final word is typed correctly (`words` / `quote` mode).

### Controls
- **Type** to start and complete the test.
- **Backspace** deletes a character; `Ctrl/Alt + Backspace` deletes a word.
- **Space** moves to the next word (incorrect words are marked).
- **Tab + Enter** restarts the test.
- **Restart / Next test** buttons reset and generate a new test.

### Metrics
- **WPM**: `correct characters / 5 / elapsed minutes` (spaces after submitted words are counted as correct progress).
- **Raw WPM**: all typed characters (including incorrect/extra/spaces) normalized to 5 chars per word.
- **Accuracy**: `correct / (correct + incorrect + extra) * 100`.
- **Consistency**: derived from the variability of per-interval WPM samples (higher = steadier pace).
- **Characters**: `correct / incorrect / extra / missed`.

## Persistence

The app stores preferences in `localStorage`:

- `pt_theme` — selected theme (`dark` / `light`)
- `pt_mode` — selected mode
- `pt_amount` — selected time/word amount
- `pt_punctuation` — punctuation toggle
- `pt_numbers` — numbers toggle
- `pt_best_wpm` — saved personal best WPM

## Customization

- **Colors and theme**: edit CSS variables in `styles.css` (`:root` and `[data-theme="light"]`).
- **Word pool / quotes**: edit the `WORDS` and `QUOTES` arrays in `script.js`.
- **Mode defaults and options**: see `normalizeAmount()`, `buildAmountOptions()`, and `loadSettings()` in `script.js`.
- **Branding**: replace `logo.svg` and `favicon.svg`.

## Tech Stack

- HTML5
- CSS3 (custom properties, responsive layout)
- Vanilla JavaScript (no frameworks, no build tools)
- Canvas API (results chart)
- LocalStorage API (settings/personal best)
