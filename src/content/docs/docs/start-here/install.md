---
title: Installation
description: Download and install Sequill on macOS, Windows or Linux.
sidebar:
  order: 1
---

## Download Sequill

Get the latest version from the [releases page](https://github.com/faishasj/sequill/releases). Each release has a file for every platform:

| Platform | File |
| --- | --- |
| macOS, Apple silicon | `Sequill-…-arm64.dmg` |
| macOS, Intel | `Sequill-…-x64.dmg` |
| Windows | `Sequill-….Setup.exe` |
| Debian, Ubuntu | `sequill_…_amd64.deb` |
| Fedora, openSUSE | `sequill-….x86_64.rpm` |

To check which Mac you have, choose **Apple menu › About This Mac**. If it lists an Apple M-series chip, download `arm64`. If it lists an Intel processor, download `x64`.

## Install on macOS

1. Open the `.dmg` file.
2. Drag **Sequill** into the **Applications** folder.
3. Open it from **Applications** or Launchpad.

## Install on Windows

Run `Sequill-….Setup.exe` to install Sequill. Once it's installed, Sequill opens and appears in the Start menu.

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
