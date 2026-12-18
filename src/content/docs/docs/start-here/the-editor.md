---
title: The editor at a glance
description: The editor puts the whole story in one window. The graph sits in the middle, with the details of whatever you've selected around it and the story running underneath.
draft: true
sidebar:
  order: 3
---

## The window

<!-- shot: editor-window — the whole window with an example story open, a node selected and the Run tab showing -->

From left to right:

- **Activity bar.** The column of icons on the far left. Each one opens a view in the sidebar: **Explorer**, **Export** and **Story settings**. Click the open one again to close the sidebar.
- **Sidebar.** The view you picked.
- **Canvas.** The story's graph, with the bottom panel underneath it.
- **Inspector.** On the right, whenever exactly one node is selected.

Along the bottom, the **status bar** counts problems, nodes, paths and variables. It also shows whether your changes are saved, and where the story's file is.

Every edge between areas can be dragged to resize it.

## Sidebar views

- **Explorer** (<kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>E</kbd>) lists every node, portal and comment in the story, with its variables in a pane underneath. Type in its filter to find a node by its name or opening words, or type a `#tag` to find tagged nodes.
- **Export** (<kbd>⌘</kbd> <kbd>E</kbd>) turns the story into a web page.
- **Story settings** holds the title, theme, custom CSS, reader options and script.

## Canvas

Each node is a small window. The title strip shows its name and the kind of node it is, the body shows its text, and the footer lists its paths and actions. Paths are the lines between nodes.

- **Add a node:** right-click empty canvas and choose **Add node**, or drag a path from a node's footer to empty space.
- **Select:** click a node or path. Shift-click adds to the selection, and Shift-drag selects everything in a box.
- **Move around:** drag the background to pan and scroll to zoom, or use the strip in the bottom-left corner. **Fit** shows the whole graph.
- **Keyboard:** the arrow keys step between nodes, and <kbd>↵</kbd> opens the selected one in the inspector.

## Inspector

The inspector edits the selected node, in four tabs:

| Tab | Holds |
| --- | --- |
| **Content** (<kbd>⌥</kbd> <kbd>C</kbd>) | The text the reader sees |
| **Paths** (<kbd>⌥</kbd> <kbd>P</kbd>) | The path type, choices, and where each path leads |
| **Actions** (<kbd>⌥</kbd> <kbd>A</kbd>) | Changes to variables as the story enters or leaves the node |
| **Properties** (<kbd>⌥</kbd> <kbd>E</kbd>) | Its name, delay, role, and hooks for custom CSS |

A tab the node can't use is greyed out.

## Bottom panel

<kbd>⌘</kbd> <kbd>J</kbd> shows or hides it.

- **Run** (<kbd>⌥</kbd> <kbd>R</kbd>) plays the story as a reader will see it. Press <kbd>⌘</kbd> <kbd>R</kbd> to start it from the top.
- **Problems** (<kbd>⌥</kbd> <kbd>O</kbd>) lists anything that would stop or stall the story, and anything that looks unintended. Click a problem to go to it.

## Command palette

Press <kbd>⌘</kbd> <kbd>K</kbd> and start typing. The palette finds every command, with its shortcut, and every node by name, so it's also the quickest way to jump around a large story.

## Settings

**Settings…** (<kbd>⌘</kbd> <kbd>,</kbd>) holds the app's own options: language, autosave, colour mode and text size, how the canvas behaves, and the defaults for new nodes and exports.

:::tip
Shortcuts here are for macOS. On Windows and Linux, use <kbd>Ctrl</kbd> for <kbd>⌘</kbd> and <kbd>Alt</kbd> for <kbd>⌥</kbd>.
:::
