# Docs style guide

How the pages under `src/content/docs/docs/` are written. Every page follows it, whoever writes it. The Getting started pages are the worked example: when this guide doesn't cover something, do what they do.

## Who reads them

People who want to write interactive fiction. Many have never coded and don't know developer words (no "IDE", "repo", "runtime" or "graph traversal"). Assume they know how to use a computer and nothing about Sequill. The Script pages and Contributing are the exceptions: there, readers know JavaScript.

## Page shape

1. **Frontmatter.** `title` is the topic in sentence case (`Nodes and paths`). `description` is the lead: one or two direct sentences on what the feature does and why someone would use it, not a tour of how it works and not the title restated. It shows under the title, so the body never repeats it. A page that goes straight into steps first gets a short paragraph on when to use the feature, from the shared ferry story where it fits. No rhetorical questions or chattiness.
2. **Sections** with `##` headings that make sense on their own in the page's table of contents. Task sections are imperative and short, naming the thing they act on (`Create a fork`, `Save your story`, never `Save it`). Reference sections name their subject with the usual term (`Variable types`, `Path evaluation`, `HTML structure`), not a phrase or a metaphor (`Build the inside`, `Where things live`). Use `###` only when a section really splits in two.
3. **Related pages.** No `## Next steps` section: the page's Next button leads on. Link related pages in the text instead, where the feature first comes up, for readers who arrive from a search.

Keep pages short. A page that needs more than six sections is two pages.

## Voice

- Second person, present tense: "Drag the port to empty canvas." Not "the user", "we" or "let's".
- Plain words and short sentences. One idea per sentence: don't join several behaviours into one sentence, even when that adds a few words.
- Lead with what the reader can do, not what the app does inside. "Choose **Remove condition** to remove the frame and keep its text", not "the button takes the frame away".
- Say "the story" for what the reader plays, and keep "run" for the Run tab and its controls (**Restart run**). Don't make the story or the page the actor where the reader is: "The reader can choose **Restart**", not "the story page offers **Restart**".
- Conditions are **met** and paths **match**: "the first path whose conditions are met", not "whose conditions hold" or "the path catches them".
- Name what you mean instead of "it", "one" or "them" when two things could be meant, and skip filler like "So", "This one…" and "The rest…".
- Leave out what the reader doesn't need before acting: confirmation dialogs, what deleting obviously deletes, small UI details such as counts at the end of a list.
- Say what to do, then what happens when it isn't obvious or needs a name: "Choose **Create story**. The editor opens with one node, tagged `START`."
- No marketing ("powerful", "seamless", "simply", "just"), no jokes, no exclamation marks.
- No claims that can't be checked in the app, such as how long something takes ("about ten minutes") or that a way is the quickest.
- Don't explain what the reader can see on screen, and don't confirm what a step plainly did ("The text shows in the node as you type"). Explain what it means or what it changes. If the reader needs to see it, show it with a screenshot or clip instead.
- Australian/British spelling in prose (colour, organise, behaviour). UI labels are quoted exactly as the app shows them in US English, even where that differs (**Color mode**, **Ignore capitalization**).

## Steps

- Number steps only when order matters. Each step is one action, starting with a verb.
- Put text the reader types in backticks, however long (`A door stands at the end of the corridor. Light shows under it.`). Never a quote block.
- A result worth naming goes after the steps, not inside them.

## The app's words

Use the editor's terms, exactly, and never a synonym. They're the messages in sequill-desktop's `src/i18n/locales/en-US/`: check every label against them before using it. The ones that come up most:

| Say | Never |
| --- | --- |
| node, path | passage, edge, link (for a path) |
| **Choice** (path type) | button |
| link (a choice written in the text, `[[label]]`) | hyperlink |
| **Run**, the Run tab | preview, play mode |
| **Go to** | navigate, jump |
| portal, placed on a graph | ref, call site, subroutine |
| comment | note, sticky |
| canvas, **Main graph** | board, workspace |
| story page (what readers see) | output, frontend |

- UI labels are bold, with their ellipsis when the app has one: **Add portal…**, **Export story…**.
- Menu routes use `›`: **File › Open example…**.
- Variables the writer names, tags, anchors and anything the reader types go in backticks: `hp`, `#clue`, `{{hp}}`.
- Comparators, connectives and action operators go in backticks too, as the app's own words: `is`, `has word`, `and`, `set to`, `set by function`. So do values such as `true`.
- Bold only labels the reader looks for in the app. Don't bold a term to define or stress it: "Each node holds a passage of text", not "Each **node**".
- Built-in variables are labels the app gives them, picked from a menu, so they're bold like any label: **response**, **last response**, **visits**.

## Keys

- Write a shortcut with the `Keys` component, spelled as in the app's `COMMAND_SPECS` (sequill-desktop `src/features/commands/command-specs.ts`): `<Keys k="Mod+Shift+E" />`. It shows the chord as the app does on the reader's system: `⇧⌘E` on a Mac, `Ctrl+Shift+E` elsewhere. Check every shortcut against `COMMAND_SPECS` (or the Electron menu in `src/index.ts` for `native` ones); never write one from memory.
- A key that isn't a shortcut, such as Enter on the canvas or the arrow keys, is a plain `<kbd>`, written as the app shows it (`<kbd>↵</kbd>`).
- Give a shortcut in brackets after the action it runs, the first time on a page: "choose **New story** (<Keys k="Mod+N" />)".
- A page that uses `Keys` is `.mdx` and imports it: `import Keys from "../../../../components/docs/Keys.astro";`.

## Boxes

- `:::tip` for a shortcut or a quicker way to do what the page just showed. One or two sentences, no title.
- `:::caution`, with no title, only for behaviour that gives an unexpected result, such as a story that ends silently. It can quote the Problems tab's message as the app words it.
- Mention what the Problems tab reports in the text, in a sentence where the subject is explained, not in a box. Only for a common mistake; the [Problems](/docs/run-and-export/problems/) page covers the rest, so don't list every message.
- `:::danger` only for something that loses work.
- At most two boxes on a page, and never two in a row.

## Links

- Link to another page with its full path from the site root, with a trailing slash: `[Portals](/docs/structure/portals/)`.
- Link the words that say where it goes, never "here" or "this page".
- Link a page the first time it's useful, not every time it's named.

## Screenshots

Screenshots are taken by a script from the real app, never by hand, so they match in size, zoom and colour. Each one is a named shot in its section's file in `scripts/screenshots/shots/` (`structure.mjs`, `state.mjs`, …): what to open, what to click or select, and what to keep. Ids start with the page's name (`portals-add`), and story files for shots go in `scripts/screenshots/stories/`, named the same way. `npm run screenshots` renders every shot in light and dark into `src/assets/docs/shots/` (`npm run screenshots -- <id>` renders the ones whose id contains it). It needs a sequill-desktop checkout beside this repo, or at `SEQUILL_DESKTOP`, installed with `PIXELARTICONS_LICENSE_KEY` set. Set `SEQUILL_EDITOR_BUILD` to a folder to build the editor there once and reuse it on later runs.

A page with screenshots is `.mdx` and shows each with the `Shot` component, which picks light or dark to match the reader:

```mdx
import Shot from "../../../../components/docs/Shot.astro";

<Shot id="first-story-run" alt="The Run tab playing the story in Inkwell: the opening line, then two choices." />
```

### When to show one

- Show what the reader hasn't seen yet: a dialog, panel or view the first time a page sends them there.
- Show the result of a set of steps, so the reader can check theirs looks the same.
- Skip what the words already cover: a single button, a field, a menu with one item to pick.
- Use a clip, not a screenshot, for an action that moves: dragging a path, resizing, reordering. A screenshot can only show where it starts or ends.

### Placing them

- One screenshot per idea, cropped to the part being explained (an element, or the box around some). Never the whole window, except on Editor overview.
- Put a shot after the step that produces what it shows, never before.
- Use the example stories, or a story file in `scripts/screenshots/stories/`. Never a real person's story.
- Alt text says what the picture shows, not "screenshot of…".
- A shot of one step sits inside that step, indented under it, so the list keeps its numbers.
- Until a shot exists, leave a comment where it goes: `{/* shot: first-story-choices — the start node's Paths tab with two choices */}`.

### Clips

A clip is a shot with a `clip` function instead of `take`: it moves the pointer with the `glide` and `drag` helpers and calls `frame(box)` for each frame to keep. It's saved as a looping animated WebP, which is smaller and sharper than a GIF, plus its last frame as a PNG. The `Clip` component shows the PNG to readers who prefer reduced motion.

```mdx
import Clip from "../../../../components/docs/Clip.astro";

<Clip id="first-story-connect" alt="The pointer drags from a choice's port to empty canvas, and a new node appears there." />
```

- Keep a clip to one action, a few seconds long, and hold the result for two seconds before it loops.
- Keep the box still: if the app moves the canvas after the action, set the scene up so it doesn't.
- Alt text describes the action from start to end.

## Checking

Before a page is done:

- Every label, shortcut and behaviour is checked against sequill-desktop's `main`: messages, `command-specs.ts` and the code that does the thing.
- If something can't be confirmed, leave it out and say so in the PR or message, rather than guessing.
- Pages stay `draft: true` until Faisha approves them.
