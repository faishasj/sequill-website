---
title: Your first story
description: Write a short choice-based story from a blank page, play it in the Run tab, then export it as a web page. It takes about ten minutes.
draft: true
sidebar:
  order: 2
---

A Sequill story is a graph. Each **node** holds a passage of text, and **paths** lead from one node to the next. The reader moves along the paths by picking a choice or typing a reply.

Here you'll write a story with one decision: a door the reader can open or walk away from.

## Start a story

1. On the welcome screen, choose **New story** (<kbd>⌘</kbd> <kbd>N</kbd>).
2. Pick a theme. It sets how the story looks to readers, and you can change it at any time. **Inkwell** is a good start.
3. Choose **Create story**.

The editor opens with one node on the canvas, tagged `START`: the first thing the reader sees.

<!-- shot: first-story-new — a new story's canvas with its start node -->

## Write the opening

Click the start node, then type in the inspector's **Content** tab, on the right:

> A door stands at the end of the corridor. Light shows under it.

The text shows in the node on the canvas as you type.

## Offer two choices

A new node waits for the reader to type a reply. This one should offer choices instead.

1. Open the **Paths** tab (<kbd>⌥</kbd> <kbd>P</kbd>).
2. Set **Path type** to **Choice**.
3. Choose **+ Choice** twice, and name the choices `Open the door` and `Walk away`.

Each choice now has its own row in the node's footer on the canvas, with a port on its right edge.

<!-- shot: first-story-choices — the start node's Paths tab with two choices, beside the node's footer -->

## Connect each choice

1. Drag from the port beside `Open the door` to an empty part of the canvas, and let go. Sequill adds a node there, with a path from the choice.
2. Type its text: `The room beyond is full of candles, all lit.`
3. Do the same from `Walk away`, and type: `You leave the light behind you.`

## End the story

A node with no paths out is a dead end, and the Problems tab reports it. Tell Sequill these two are meant to end the story: right-click each one and choose **Mark as end**.

## Play it

Press <kbd>⌘</kbd> <kbd>R</kbd>. The story plays in the **Run** tab at the bottom, in its theme, as a reader will see it. Pick a choice, then choose **Restart** to try the other.

<!-- shot: first-story-run — the Run tab playing the story in Inkwell -->

Keep the Run tab open while you write: edits show in the run straight away.

## Save it

Press <kbd>⌘</kbd> <kbd>S</kbd> and choose where to keep the story. It saves as a `.sequill` file. From then on, Sequill saves your changes as you work.

To give the story a title, open **Story settings** from the activity bar on the left and fill in **Title**.

## Export it

Press <kbd>⌘</kbd> <kbd>E</kbd> to open the **Export** view, then choose **Export story…**. You get one HTML file with everything inside it. Open it in a browser, send it to a friend, or put it on any website.

## Next

- [The editor at a glance](/docs/start-here/the-editor/) names every part of the window.
- [Nodes and paths](/docs/structure/nodes-and-paths/) covers typed replies, where the reader writes their own answer.
- Open an example story from the welcome screen to see what a finished one looks like.
