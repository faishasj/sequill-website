---
title: Portals
description: A portal is a named piece of story you can place anywhere — a shop, a fight, a phone call. The run steps into it, plays it through, and comes back to where it left.
draft: true
sidebar:
  order: 4
---

<!-- A sample page for the docs theme, from the mockup. Real copy comes once the page list is agreed. -->

## Place a portal

Right-click the canvas and choose **Add portal…**. Type to find an existing portal and place it, or pick **New portal “name”** to create one, place it and step inside. You can also turn a group of nodes into a portal with **Move to new portal**, as long as paths come into at most one of them and leave from at most one.

:::tip
Open the Explorer with <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>E</kbd> to see every portal, rename it, or go inside.
:::

## Entry and exits

Every portal has exactly one **entry**, where the run arrives. It can have any number of **exits**. An exit shows its text, then the run returns along the paths of the portal it came through, labelled _on return_. An exit without text returns at once.

:::caution[Problems tab]
A portal without an entry is an error: the run ends when it enters. Deleting a portal leaves its placements in place, and Problems lists each one.
:::

## Nesting

Portals can be placed inside other portals, as deep as you like. Each return goes back one level, to the portal that called it.

```js
sequill.define("price", (item) => item.cost * 2);
```
