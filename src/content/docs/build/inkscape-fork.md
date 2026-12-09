---
title: "Inkscape: Inkboard XTXP edition"
description: Inkscape 1.4 as a live XTXP client. What the prototype does, how it's built, and where its limits are.
---

[Inkboard XTXP edition](https://github.com/xtxp-link/xtxp-inkscape) is a working prototype, in alpha, with [downloads](/try-it/#inkscape-inkboard-xtxp-edition) for Linux, macOS and Windows.

## What it does

- Opens a shared document: **File > Open XTXP Document…**
- Sends your edits as you make them, including while you drag an object or a path node. Other people's edits appear in your drawing.
- Keeps their edits out of your undo history, so Ctrl+Z undoes only your own.
- Has the `< + >` bar: `<` pauses merging both ways, `+` merges now, `>` lists and edits remotes.

## How it's built

It is an overlay on a pinned Inkscape 1.4 commit, not a copy of Inkscape: one module, three small patches (the build, the File menu, and drag hooks in the select and node tools) and a Rust muppet linked through a C interface.

- **Capture.** The module observes Inkscape's XML tree and sends each change as it happens. Drags are streamed at most every 50 ms for each element and attribute.
- **Node mapping.** A side table maps Xmesh node IDs to Inkscape's XML nodes.
- **No echoes.** Observation is muted while remote edits are applied.
- **Tests.** CI runs the muppet's tests and the module's tests on Linux, and smoke runs on macOS and Windows.

### What came from Inkboard

[Inkboard](/discussion/prior-art/#inkboard-and-pedro) was Inkscape's Jabber whiteboard. The module keeps its shape, with XTXP in place of XMPP:

| Inkboard | Here |
| --- | --- |
| `InkboardDocument` | `observer` |
| `KeyNodeTable` | `node-map` |
| `handleChange` | `applier` |
| `SessionManager` | `session` |

## Limits today

- Only elements and text are shared. Comments, processing instructions, Inkscape's view settings and elements in namespaces Xmesh doesn't know, such as RDF metadata, stay local.
- What Inkscape writes while you edit, such as new `id`s and `sodipodi:` attributes, goes into the shared document too.
- An element someone else re-orders or regroups arrives as a new element, so your selection on it is dropped.
- Pending edits are counted on the bar but not outlined on the canvas.
- Inkscape 1.4 doesn't support CSS variables, so drawings that colour shapes with `var()` lose those colours.
- The macOS and Windows downloads aren't signed. PDF import is off in both.

## Later: a deeper fork?

<span class="status status--open">open</span>

The overlay works well for the prototype. A deeper fork of Inkscape is worth considering if we run into things the overlay can't reach. Nothing has been decided or started.

[Decision log](/discussion/decisions/) entries written before the prototype expected a maintained fork, with the engine as a submodule, scheduled rebases onto Inkscape's main branch and a tracked diff size. None of that is in place.
