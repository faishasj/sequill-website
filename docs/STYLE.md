# Sequill documentation style guide

This guide applies to the documentation in `src/content/docs/docs/`, including its examples, screenshots and clips.

The aim is to help authors understand Sequill, complete tasks and find information quickly. Documentation should be accurate, approachable, precise and easy to scan. It should explain the application, not market it or describe every visible detail.

## Audience

Write for people creating interactive fiction. Assume they are comfortable using a computer but may be new to Sequill, interactive fiction tools or programming. Explain unfamiliar concepts when they become relevant. The scripting and contributing pages can assume the technical knowledge their subjects require.

Address the author as **you** and the person playing the story as **the reader**.

Make each page understandable on its own. Readers may arrive through search rather than follow the sidebar in order. Link to prerequisite concepts rather than repeating their explanations.

Prioritise accuracy, clarity, consistency and concision, in that order. Never omit a necessary qualification merely to make a page shorter.

## Page structure

Choose the form that serves the reader's purpose.

| Form            | Purpose                      | Approach                                                                             |
| --------------- | ---------------------------- | ------------------------------------------------------------------------------------ |
| Getting started | Learn Sequill                | Introduce concepts through a clear, achievable sequence of tasks.                    |
| Feature guides  | Understand and use a feature | Explain its purpose, common tasks, examples and relevant behaviour.                  |
| Reference       | Look up precise information  | Arrange information by subject or interface area. Use tables and lists where useful. |
| Contributing    | Work on Sequill              | State prerequisites, instructions, expected results and checks.                      |

### Titles and introductions

Give each page a short, descriptive title in sentence case, such as `Nodes and paths` or `Testing your story`.

The frontmatter `description` is the lead displayed beneath the title. Explain what the subject is and why it matters in one or two direct sentences. Do not repeat the title or description in the body.

Add an opening paragraph only when useful context is missing, such as when to use the feature, how it differs from a related feature or what must already be in place.

### Headings and organisation

Use `##` for sections and `###` for meaningful subsections. Headings should make sense on their own in the table of contents.

- Use task headings for instructions: `Create a portal`, `Save your story`.
- Use subject headings for explanations and reference: `Path evaluation`, `Variable types`, `Export formats`.
- Group related instructions, examples and limitations together.
- Split a page when it serves distinct reader needs, not because it exceeds an arbitrary number of sections. A coherent tutorial or comprehensive reference may need more sections.

Avoid generic headings such as `More information` when a specific heading would be clearer. Do not add routine `Next steps` sections that duplicate pagination. A related-resources section is appropriate when it provides useful destinations beyond the normal reading sequence.

## Voice and language

Use a calm, direct and approachable voice. Write as someone who understands both Sequill and the people using it.

- Prefer second person, present tense and active voice where natural.
- Choose familiar, precise words over technical jargon and unnecessary abstraction.
- Keep sentences and paragraphs manageable. Use longer sentences when they express an important relationship or qualification more clearly.
- Avoid marketing language, rhetorical questions, jokes and conversational filler.
- Avoid “simply”, “just”, “obviously” and “easy” when they imply the reader should already know something.
- Describe observable behaviour and actual requirements. Do not make unsupported claims about performance, convenience or time needed.
- Use Australian English in prose: colour, organise, centre, behaviour, initialise. Preserve the spelling, capitalisation and punctuation of application labels and literals.

| Prefer                                                     | Avoid                                                |
| ---------------------------------------------------------- | ---------------------------------------------------- |
| Choose **Run** to test your story.                         | Simply click Run to see your story in action!        |
| The story follows the first path whose conditions are met. | The system evaluates the outgoing edges in sequence. |
| Use a map to store each character's trust.                 | Maps provide a powerful way to manage complex data.  |

Explain a result when it helps the reader understand what changed, recognise success or make the next decision. Omit obvious restatements, but retain necessary confirmations, prerequisites and warnings.

## Terminology

Use Sequill's terminology consistently for named concepts. Check UI labels against the English interface messages in the app's `src/i18n/locales/en-US/`. Keep the Glossary aligned with this guide.

| Term       | Usage                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------------- |
| Story      | The work being authored or played; use project or game when that distinction matters.                       |
| Author     | The person creating the story; usually address them as you.                                                 |
| Reader     | The person playing the story.                                                                               |
| Node       | A structural part of a graph. A passage may describe its text, but is not another name for the node.        |
| Path       | A connection between nodes, not an edge or link.                                                            |
| Graph      | Nodes and their paths, including the main graph and portal graphs.                                          |
| Canvas     | The editor area where authors arrange and connect nodes.                                                    |
| Choice     | An option the reader selects. **Choice** is also a named path type; a choice button is its visible control. |
| Link       | A selectable choice embedded in a node's text.                                                              |
| Portal     | A reusable section of a story with its own graph, which can be placed on a graph.                           |
| Fork       | A node that selects a path without asking the reader.                                                       |
| Condition  | A test that is met or not met. A path or reply may match.                                                   |
| Action     | An operation that changes story state, such as changing a variable.                                         |
| Run tab    | The named editor tab used to play and test stories.                                                         |
| Story page | The page where the reader plays a story.                                                                    |
| Comment    | An annotation on the canvas for the author.                                                                 |

Distinguish concepts rather than mechanically prohibiting synonyms. Graph and canvas are not interchangeable, for example, but button is appropriate when describing a visible button rather than naming a path type.

## Instructions and behaviour

Use numbered steps when order matters, bullets when it does not, and prose for short tasks that read more naturally as a sentence or paragraph.

- State prerequisites before the reader needs them.
- Start steps with action verbs such as choose, select, type, drag, press or open.
- Identify the relevant object and location clearly enough to find them without a screenshot.
- Group closely related actions; separate significant decisions and actions that depend on a previous result.
- Provide the interface route alongside a shortcut where practical so a shortcut is not the only way to complete a task.
- Describe results at the relevant step, or after the procedure if they concern the whole task.
- Explain what happens when important conditions are not met, when a default changes or when an operation cannot be undone.

Describe the normal workflow first, then relevant alternatives and limits. Distinguish defaults from requirements, and errors from warnings. Link to more specialised material where it would otherwise interrupt the main explanation.

## Formatting

Use formatting to convey meaning and support scanning, not decoration.

| Content                                       | Convention                                                     | Example                                        |
| --------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------- |
| UI labels                                     | Bold, including exact punctuation and ellipses                 | **Add portal…**, **Run**                       |
| Menu routes                                   | Bold labels separated by `›`                                   | **File › Open example…**                       |
| Named options and types                       | Bold for a UI label; normal prose for the concept              | Set **Path type** to **Auto**.                 |
| Built-in variables                            | Bold for the displayed label; inline code for the literal name | **last response**, `response`                  |
| User-defined identifiers                      | Inline code                                                    | `coins`, `lantern`, `trust.alice`              |
| Comparators, connectives and action operators | Inline code when referring to the operator itself              | `is`, `and`, `subtract`, `set by function`     |
| Literal values and short input                | Inline code                                                    | `true`, `the island`, `[[board now]]`          |
| Expressions, selectors and filenames          | Inline code                                                    | `{{coins}} * 2`, `.node.current`, `index.html` |
| Longer input, commands or code                | Fenced code block with a language identifier where appropriate | `js`, `css`, `bash`, `text`                    |
| Story and example titles in prose             | Italics                                                        | _The Ferry_, _Dungeon of DOOM.EXE_             |

Use bold sparingly beyond UI labels, for example to clarify an important warning or help readers scan a glossary. Do not bold every newly introduced term.

Use tables for comparisons and lookup information rather than procedures or ordinary prose. Keep runnable code examples complete and copyable.

### Keyboard input

Use `Keys` for shortcuts and platform-dependent modifier combinations. Follow the shortcut spelling in Sequill's command definitions rather than hardcoding a platform-specific symbol.

```mdx
import Keys from "../../../../components/docs/Keys.astro";

Choose **Run** (<Keys k="Mod+R" />).
```

Use `<kbd>` for individual keys, such as `<kbd>↵</kbd>` or `<kbd>Esc</kbd>`, matching the application's conventions. Give a shortcut at its first useful mention on a page rather than repeating it at every occurrence. Check keyboard behaviour against the application source, including native menu accelerators.

## Examples and the shared story

Use _The Ferry_ across the core feature documentation, including testing, problem checking and exporting. A familiar scenario lets readers focus on Sequill instead of learning a new setting on every page.

Keep the first-story tutorial independent and small. Advanced pages may use purpose-built examples or existing example stories when these better demonstrate the feature.

Maintain a consistent set of facts for the shared story. The baseline for new examples is:

- A traveller at a quay who wants to cross to an island.
- The ticket office, gangway, ferry and island as recurring locations.
- A crossing fare of 2 coins, with the reader starting with `coins = 3`.
- Captain Alice (`captain = "Alice"`) and the existing map keys `alice` and `bob` where character state is demonstrated.
- The lantern (`lantern = false`) and inventory (`pack` initially containing `rope` and `bread`) where relevant.

These conventions do not require every fixture to contain the whole story. If a different value or initial state is necessary to demonstrate a feature, make the variation intentional and explain it if it could confuse the reader. Update the shared conventions and affected examples together when changing them.

Use focused fixtures so each example is independently understandable. Avoid irrelevant branches, variables and narrative detail. Do not require readers to recreate the entire story or complete another page to understand a feature.

Examples of correct authoring should be valid stories. An intentionally incomplete editing fixture or broken story for Problems is an exception when the purpose is clear. Keep prose, data, images and alternative text in agreement.

## Notices and troubleshooting

Put ordinary explanations, restrictions and common Problems messages in the main text. Use an admonition when the information warrants extra prominence.

| Admonition   | Use                                                                     |
| ------------ | ----------------------------------------------------------------------- |
| `:::note`    | Important context or a qualification that might otherwise go unnoticed. |
| `:::tip`     | An optional shortcut, technique or alternative workflow.                |
| `:::caution` | Behaviour that may surprise the author or produce an unwanted result.   |
| `:::danger`  | A substantial risk of losing work or an irreversible consequence.       |

Keep notices concise. Add a custom title only if it clarifies the subject. Do not repeat nearby prose or add notices merely to vary the layout. If a page has many notices, reconsider their placement rather than enforcing a fixed limit.

Quote exact Problems messages in inline code when the wording helps authors recognise or search for them. Explain the consequence and the remedy. Link to the Problems page for broader troubleshooting instead of duplicating its reference tables.

## Links and navigation

Link related concepts when it helps the reader understand a prerequisite, perform a task or find a more detailed explanation. Use descriptive link text that makes sense independently; avoid “click here”. Link the first useful mention rather than every occurrence.

Use site-root paths with trailing slashes for internal documentation links. Include an anchor when the relevant information is in a particular section:

```md
[Portals](/docs/structure/portals/)
[Path types](/docs/structure/nodes-and-paths/#path-types)
```

Check paths and anchors when adding, moving or renaming pages. Avoid additional pages that merely duplicate material already covered adequately.

## Screenshots and clips

A visual should improve comprehension or help the reader perform a task. Prefer a screenshot for a static layout or result, and a clip when movement or interaction is important. Use an orienting visual before instructions when helpful; otherwise place it beside or after the relevant explanation or step.

### Composition and accessibility

- Capture the real application with the automated workflow. Never invent UI labels or behaviour.
- Frame the relevant area with sufficient context to identify it. Use a full window when orientation requires it, not by default.
- Maintain readable text, consistent zoom and cropping, and check light and dark appearance. Avoid unrelated distractions and never use a real person's story or private data.
- Show meaningful outcomes or differences, not merely a button the instructions already identify.
- Write alternative text that describes the relevant content, result or action without inventorying incidental controls or starting with “Screenshot of…”. Keep essential instructions in the main text; do not rely on alternative text or motion alone.
- Indent visuals belonging to individual numbered steps so list numbering remains correct.

### Capture workflow

Screenshot definitions live in `scripts/screenshots/shots/`, story fixtures in `scripts/screenshots/stories/`. Use stable IDs prefixed with the page name, such as `portals-add` or `variables-new`.

Run `npm run screenshots` to generate light and dark assets, or `npm run screenshots -- <id>` to regenerate matching shots. The workflow needs a checkout of the app, [faishasj/sequill](https://github.com/faishasj/sequill), beside this repository as `sequill` or at `SEQUILL_DESKTOP`, with its dependencies installed. `SEQUILL_EDITOR_BUILD` can point to a reusable editor build directory.

Use `.mdx` for pages containing `Shot`, `Clip` or `Keys`. Use the correct relative import path for the page location. For a standard section page:

```mdx
import Shot from "../../../../components/docs/Shot.astro";

<Shot
  id="first-story-run"
  alt="The Run tab playing the opening passage, followed by two choice buttons."
/>
```

Use an MDX comment to identify a planned visual until it exists. Remove unresolved placeholders before publication.

### Animated demonstrations

A capture definition with a `clip` function uses the existing pointer and framing helpers (`glide`, `drag`, `frame(box)`). Clips generate looping animated WebP assets and PNG fallback frames. The `Clip` component selects light or dark assets and uses the fallback for readers who prefer reduced motion.

```mdx
import Clip from "../../../../components/docs/Clip.astro";

<Clip
  id="first-story-connect"
  alt="The pointer drags a choice's port onto empty canvas, creating and connecting a new node."
/>
```

Focus on one interaction or a tightly related sequence. Keep movement easy to follow, the frame stable and the result visible long enough to read before the loop repeats. Check that the static fallback remains useful.

## Technical verification and publication

The application is the source of truth. Check claims against the desktop revision the documentation will describe, normally the app's `main` during development. If documenting a released version, verify against that version instead.

- Check exact English labels in `src/i18n/locales/en-US/` and shortcuts in `src/features/commands/command-specs.ts` or the native menu implementation in `src/index.ts`.
- Check actual behaviour in the relevant source and tests. Exercise uncertain or consequential workflows in the application where possible.
- Verify defaults, limits, ordering, error handling, file formats, recovery behaviour and platform differences. Include applicable exceptions and qualifications.
- For scripts, check signatures, arguments, return values, event timing and failure behaviour. Test runnable examples and distinguish supported APIs from internal implementation details.
- Screenshots confirm what is visible, not necessarily how a feature behaves in every case. Do not infer general guarantees from a single example.
- If something cannot be verified, do not publish it as fact. Qualify or omit it, and record the outstanding question in the PR.

### Review checklist

- [ ] The page has a clear purpose and contains the information needed to understand or use the feature.
- [ ] Terminology, labels, shortcuts, procedures and examples match the application and related pages.
- [ ] Defaults, constraints, important failure cases and platform differences are accurate.
- [ ] Links, anchors and component imports are valid.
- [ ] Visuals represent the documented state and have meaningful alternative text.
- [ ] The site builds, and changed pages are checked in their rendered form, including narrow layouts and light and dark appearance where relevant.
- [ ] Related references and the Glossary are updated if a feature or term has changed.
- [ ] Unverified behaviour, missing assets and outstanding work are identified in the PR.

New pages remain `draft: true` until Faisha approves them for publication. Keep editorial and visual revisions proportionate to their benefit. A technically accurate, useful page does not need rewriting merely to make it sound different.
