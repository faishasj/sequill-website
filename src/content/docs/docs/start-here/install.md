---
title: Installation
description: Download and install Sequill on macOS, Windows or Linux.
draft: true
sidebar:
  order: 1
---

## Download Sequill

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

Run `Sequill-… Setup.exe` to install Sequill. Once it's installed, Sequill opens and appears in the Start menu.

## Install on Linux

Install the package for your distribution from the folder you downloaded it to:

```sh
# Debian, Ubuntu
sudo apt install ./sequill_*_amd64.deb

# Fedora
sudo dnf install ./sequill-*.x86_64.rpm
```

Then open **Sequill** from your app launcher.

## Build from source

Sequill is open source. To build it from source or help develop it, see [Develop Sequill](/docs/contributing/develop/).

## Next steps

Once Sequill is installed, follow [Your first story](/docs/start-here/your-first-story/) to get started.
