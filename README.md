# Dan Sullivan — Portfolio

Live at **[dansully7.com](https://dansully7.com)**. Every time you save a change here, the site rebuilds and goes live by itself in about a minute.

**You never need to touch code to update your content.** Everything you'd want to change is in the `content/` folder.

```
content/
├── home/
│   ├── index.md        ← homepage text: intro, about, experience, skills, contact links
│   ├── avatar.webp     ← small photo in the header
│   ├── portrait.webp   ← big photo in About
│   ├── hero.mp4        ← animation under the intro (+ hero.webp still frame)
│   └── logos/          ← "worked with" logos
└── projects/
    ├── hestia/
    │   ├── index.md    ← the case study text
    │   ├── cover.webp  ← card image on the homepage
    │   ├── cover.mp4   ← optional: makes the cover animated
    │   └── …           ← the rest of the images for this case study
    ├── quintain-living/
    └── …
```

---

## ✏️ Change some text

1. On GitHub, open the file (e.g. `content/home/index.md` or `content/projects/hestia/index.md`).
2. Click the **pencil icon** (top right of the file).
3. Make your edit.
4. Click **Commit changes** → **Commit changes**.
5. Wait ~1 minute and refresh dansully7.com. Done.

> **Tip:** press the `.` key while looking at the repo on github.com. It opens a full editor in your browser (like a simple VS Code), which is nicer for bigger edits and lets you drag and drop images.

### The bit between the `---` lines
The top of each file holds the **settings**: title, summary, role and so on. Keep the format `label: value` and keep quotes around text that has a colon (`:`) in it.

### The rest of the file is the case study
It's written in Markdown, which is just plain text with a few symbols:

| You type | You get |
|---|---|
| `## Heading` | A big section heading |
| `### Label` | A small bold label (e.g. "Context") |
| `---` | Start a new row (see below) |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `1. item` / `- item` | numbered / bullet list |
| `![description](./image.webp)` | an image |

### How a case study page is laid out
The page is built in **rows**. A line with just `---` on it starts a new row.

- **A row with text and images** puts them side by side. Whichever comes first in the file goes on the left: images first means images on the left, text first means images on the right.
- **A row with only images** shows them in a grid, two across.
- **A row that's only a `>` quote** becomes the coloured principle banner (illustration, name, definition).
- **The first row** (the Overview) always sits next to the cover animation, with the Industry / Duration / Role / Method pills above it.

On phones, everything stacks into one column automatically.

**Project colour:** the `color:` setting (e.g. `"#5e96d8"`) sets the label colour on the homepage card and the principle banner colour.

---

## 🖼️ Add or swap an image

1. Open the project's folder, e.g. `content/projects/hestia/`.
2. Click **Add file → Upload files**, drag your image in, and commit.
3. In that project's `index.md`, reference it by its file name: `![What the image shows](./my-new-image.png)`

Any size or format (PNG, JPG, WebP) is fine. The site automatically resizes and compresses images, so you can export straight from Figma at 2×.

To change a **cover**, either upload a new file named `cover.webp` (replacing the old one) or change the `cover:` line to point at your new file.

### 🎬 Animated covers
If a project folder contains a file called **`cover.mp4`**, it plays as a silent, looping animated cover on the homepage card and at the top of the case study. The still `cover.webp` shows while it loads, so keep that too, ideally a frame from the same animation.

- **To swap an animation:** upload a new `cover.mp4` to the project folder, replacing the old one.
- **To use a still image instead:** delete `cover.mp4`.
- **Tips:** export MP4 (H.264) from Figma, After Effects or Jitter, at about 1280px wide, 4–10 seconds, no sound, ideally under 2MB. GIFs work poorly on the web (huge files, blurry colours), so convert any GIF to MP4 first. Ask Claude if you get stuck.

The big animation under the homepage intro works the same way: `content/home/hero.mp4` (with `hero.webp` as its still frame).

---

## ➕ Add a new case study

1. Open `content/projects/`, then **Add file → Create new file**.
2. Name it `new-project-name/index.md`. The folder name becomes the web address: dansully7.com/new-project-name
3. Copy everything from an existing case study's `index.md`, paste it in, and rewrite.
4. Upload a `cover` image (and any others) into the same new folder.
5. Commit.

**Ordering:** the `order:` number controls the position on the homepage (1 = first).
**Hide without deleting:** add `hidden: true` to the settings.

---

## 🎨 Change colours or fonts
Colours live at the top of `src/styles/global.css` (look for `--accent: #e2f505;`). Change a hex value and commit. For anything bigger, like layout changes or new sections, ask Claude.

## 😬 Broke something?
If a change has an error, the site **won't** update. The live site stays exactly as it was, so nothing breaks publicly. You'll see a red ✗ next to your commit on GitHub. Undo your last edit, or ask Claude to fix it.

Every version is saved forever in **History** (the clock icon), so nothing is ever lost.

---

<details>
<summary>For developers</summary>

Built with [Astro](https://astro.build). `npm install`, `npm run dev`, `npm run build`. Deployed to GitHub Pages by `.github/workflows/deploy.yml`. The content schema is in `src/content.config.ts`.
</details>
