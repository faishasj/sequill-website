/**
 * Every string on the landing page, in English, the base every other locale
 * falls back to. Placeholders use single braces, {name}; a placeholder that
 * holds markup (a link) is filled by a slot of the same name in <Message>.
 */
const en = {
  "site.title": "Sequill",
  "site.description":
    "Sequill is a free, open-source interactive fiction engine with visual story editing, built-in natural language processing, playtesting and web publishing.",

  "nav.label": "Main",
  "nav.home": "Sequill home",
  "nav.docs": "Docs",
  "nav.github": "GitHub",
  "nav.webApp": "Web app",
  "nav.download": "Download",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",

  "docs.tag": "Docs",
  "docs.home": "Home",
  "docs.breadcrumbs": "Breadcrumbs",
  "docs.group.startHere": "Getting started",
  "docs.group.structure": "Story structure",
  "docs.group.state": "Story logic",
  "docs.group.runAndExport": "Testing and publishing",
  "docs.group.advanced": "Advanced",
  "docs.group.reference": "Reference",
  "docs.group.contributing": "Contributing",

  "hero.tagline":
    "Write, branch, playtest and publish interactive fiction, all in one integrated engine.",
  "hero.download": "Download for {os}",
  "hero.downloadNarrow": "Get it for desktop",
  "hero.webApp": "Write in your browser",
  "hero.note": "Free and open source · Also for {first} and {second}",
  "hero.noteNarrow": "Free and open source · For macOS, Windows and Linux",

  "graph.label":
    "A story graph in the Sequill editor, rewriting itself as a short story in one genre after another",
  "graph.start": "START",
  "graph.choice": "CHOICE",
  "graph.end": "END",
  "graph.text": "TEXT",
  "graph.always": "always",

  "engine.heading": "Create any kind of story.",
  "engine.body":
    "A single engine for choice-driven adventures, branching narratives, chat fiction, and visual novels. Build the story you want without committing to a particular format. It remembers every choice, action, and variable, so the story can respond to everything that came before.",
  "engine.link": "How stories work →",
  "engine.label":
    "Four stories made in Sequill, each in one of its themes: a choice-based story in Inkwell, a text adventure in Phosphor, chat fiction in Chatter and a visual novel in Spotlight",
  "engine.choice.title": "Choice-based story",
  "engine.choice.text": "The dragon is asleep in the library. Unfortunately, it’s sitting on the book you need.",
  "engine.choice.option1": "Try to sneak past",
  "engine.choice.option2": "Offer it a biscuit",
  "engine.adventure.title": "Text adventure",
  "engine.adventure.command1": "access terminal",
  "engine.adventure.reply": "SECURITY BREACH DETECTED.\nLast login: 47 years ago.",
  "engine.adventure.command2": "view last message",
  "engine.adventure.reply2": "\"Don't let it wake up.\"",
  "engine.chat.title": "Chat fiction",
  "engine.chat.message1": "are you awake?",
  "engine.chat.message2": "i think someone’s in the house",
  "engine.chat.reply": "who is this?",
  "engine.novel.title": "Visual novel",
  "engine.novel.line": "“I kept the light on every night,” Mara says. “Just in case you came back.”",
  "engine.novel.storyTitle": "The Return",
  "engine.novel.continue": "Continue",

  "play.heading": "See how it plays as you build.",
  "play.body":
    "Build your story and play it at the same time. Test choices, inspect variables, and step backwards through the narrative to see exactly how things unfold. Catch dead ends, unreachable scenes, and broken paths before your readers do.",
  "play.link": "Tour the editor →",
  "play.label":
    "The Sequill editor: the story graph over the Run tab, where the story plays beside its variables, and the Problems tab flagging a dead end",
  "play.window": "The watchtower — Sequill",
  "play.node1.title": "Watchtower",
  "play.node2.title": "Raven",
  "play.node3.title": "Brass key",
  "play.node3.text": "You take the key. It’s still warm.",
  "play.pathRow": "response = \"{reply}\"",
  "play.take": "take key",
  "play.run": "Run",
  "play.problems": "Problems",
  "play.restart": "Restart run",
  "play.stepBack": "Step back",
  "play.variables": "Variables",
  "play.style": "Style",
  "play.script": "Script",
  "play.popOut": "Pop out run window",
  "play.hidePanel": "Hide panel",
  "play.story": "Story",
  "play.builtIn": "Built-in",
  "play.collapseAll": "Collapse all",
  "play.deadEnd": "Dead end: no paths out",
  "play.nodes": "3 nodes",
  "play.paths": "2 paths",
  "play.variableCount": "2 variables",

  "publish.heading": "Publish it on your own terms.",
  "publish.body":
    "Export your story as a standalone web page, ready to share with the world. No special reader, app, or hosting platform required. Put it on your own website, host it anywhere, or send the file directly to your audience.",
  "publish.link": "Exporting a story →",
  "publish.label": "An exported story playing in a web browser, in the Bitquest theme",
  "publish.address": "your-site.example/the-watchtower.html",
  "publish.title": "The Watchtower",
  "publish.restart": "Restart",
  "publish.text": "You stand at the foot of the old watchtower. A {raven} watches you from the door.",
  "publish.raven": "raven",
  "publish.command": "look raven",
  "publish.reply": "It tilts its head. In its beak is a {key}.",
  "publish.key": "brass key",

  "footer.about": "Free and open source · {licence}",
  "footer.copyright": "© {year} Sequill contributors",
  "footer.label": "Project",
  "footer.licence": "MIT licence",
  "footer.changelog": "Changelog",
  "footer.bug": "Report a bug",
  "footer.contribute": "Contribute",
};

export default en;
