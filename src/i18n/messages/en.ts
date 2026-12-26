/** Fallback messages use single-brace placeholders; markup placeholders are named Message slots. */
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
  "hero.noteMac": "Free and open source · Also for {intel}, {first} and {second}",
  "hero.intelMacs": "Intel Macs",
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
    "A single engine for choice-driven adventures, branching narratives, chat fiction and visual novels. Build the story you want without committing to a particular format. Use choices, actions and variables to shape how the story unfolds.",
  "engine.link": "How stories work →",
  "engine.label":
    "Four stories made in Sequill, each in one of its themes: a choice-based story in Inkwell, a text adventure in Phosphor, chat fiction in Chatter and a visual novel in Spotlight",
  "engine.choice.title": "Choice-based story",
  "engine.choice.text":
    "The dragon is asleep in the library. Unfortunately, it’s sitting on the book you need.",
  "engine.choice.option1": "Try to sneak past",
  "engine.choice.option2": "Offer it a biscuit",
  "engine.adventure.title": "Text adventure",
  "engine.adventure.command1": "access terminal",
  "engine.adventure.reply":
    "SECURITY BREACH DETECTED.\nLast login: 47 years ago.",
  "engine.adventure.command2": "view last message",
  "engine.adventure.reply2": '"Don\'t let it wake up."',
  "engine.chat.title": "Chat fiction",
  "engine.chat.message1": "are you awake?",
  "engine.chat.message2": "i think someone’s in the house",
  "engine.chat.reply": "who is this?",
  "engine.novel.title": "Visual novel",
  "engine.novel.line":
    "“I kept the light on every night,” Mara says. “Just in case you came back.”",
  "engine.novel.storyTitle": "The Return",
  "engine.novel.continue": "Continue",

  "respond.heading": "Give readers more ways to respond.",
  "respond.body":
    "Let readers select choices, follow links or type replies in their own words, all within the same story. Match typed replies by words or phrases, or use built-in natural language processing to match by meaning. You decide where each interaction leads.",
  "respond.link": "Explore reader interaction →",
  "respond.label":
    "Signal at Dawn, a story made in Sequill, in its Letterbox theme, over a picture of a radio station on a rocky island in a storm at dawn. The reader picks the choice Power the radio, then clicks the link inspect the aerial in the text. Then they type Can you get us off this island?, which Sequill matches by meaning to the author's phrase request evacuation, and the rescue shuttle answers",
  "respond.title": "Signal at Dawn",
  "respond.mode.choice": "Choice",
  "respond.mode.link": "Link",
  "respond.mode.reply": "Typed reply",
  "respond.choice.text":
    "The storm has knocked out the generator. The station has enough power for one system.",
  "respond.choice.option1": "Power the radio",
  "respond.choice.option2": "Light the landing pad",
  "respond.link.text": "The terminal flickers. You can {log} or {aerial}.",
  "respond.link.log": "read the maintenance log",
  "respond.link.aerial": "inspect the aerial",
  "respond.reply.text":
    "A voice calls through the static: “Station N-7, what do you need?”",
  "respond.reply.typed": "Can you get us off this island?",
  "respond.status.waiting": "Waiting for the reader",
  "respond.status.reply": "Waiting for a reply",
  "respond.status.matching": "Matching the reply by meaning…",
  "respond.status.matched": "Matched by meaning: “request evacuation”",
  "respond.reply.answer": "“We hear you. Rescue shuttle inbound.”",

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
  "play.pathRow": 'response = "{reply}"',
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
    "Export your story as a standalone web page that runs in any modern browser. Publish it on your own website, publish through platforms like itch.io, or share the file directly with readers. Even stories that use natural language processing can run entirely offline, with the language model included in the export.",
  "publish.link": "Exporting a story →",
  "publish.label":
    "An exported story playing in a web browser, in the Bitquest theme",
  "publish.address": "your-site.example/the-watchtower.html",
  "publish.title": "The Watchtower",
  "publish.restart": "Restart",
  "publish.text":
    "You stand at the foot of the old watchtower. A {raven} watches you from the door.",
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
