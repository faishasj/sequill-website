---
title: Install
description: Sequill runs on macOS, Windows and Linux. Download the version for your computer, install it like any other app, and you're ready to write.
draft: true
sidebar:
  order: 1
---

## Download

Get the latest version from the [releases page](https://github.com/faishasj/sequill-desktop/releases). Each release has a file for every platform:

| Platform | File |
| --- | --- |
| macOS | `Sequill-darwin-….zip` |
| Windows | `Sequill-… Setup.exe` |
| Debian, Ubuntu | `sequill_…_amd64.deb` |
| Fedora, openSUSE | `sequill-….x86_64.rpm` |

## Install on macOS

1. Open the `.zip` file. It unpacks to **Sequill**.
2. Drag **Sequill** into your **Applications** folder.
3. Open it from **Applications** or Launchpad.

## Install on Windows

Run `Sequill-… Setup.exe`. It installs Sequill and opens it, and adds it to the Start menu.

## Install on Linux

Install the package for your distribution from the folder you downloaded it to:

```sh
# Debian, Ubuntu
sudo apt install ./sequill_*_amd64.deb

# Fedora
sudo dnf install ./sequill-*.x86_64.rpm
```

Then open **Sequill** from your app launcher.

## Build it yourself

Sequill is open source. To run it from its code, or to help work on it, see [Develop Sequill](/docs/contributing/develop/).

## Next

Sequill opens on the welcome screen. [Write your first story](/docs/start-here/your-first-story/) from there.
