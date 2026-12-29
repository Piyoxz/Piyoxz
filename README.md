<img src="./assets/hero.svg" width="100%" alt="Alvio Adji Januar. I write media servers and OCR in Rust, and web apps in JavaScript and PHP." />

<p align="center">
  <a href="https://piyoxz.vercel.app"><b>Portfolio</b></a> &nbsp;/&nbsp;
  <a href="https://www.linkedin.com/in/piyoxz/"><b>LinkedIn</b></a> &nbsp;/&nbsp;
  <a href="mailto:alvioadjijanuar151@gmail.com"><b>Email</b></a> &nbsp;/&nbsp;
  <a href="https://instagram.com/notloovin"><b>Instagram</b></a>
</p>

## [AlvioRelay](https://github.com/Piyoxz/alviorelay)

A self-hosted WebRTC SFU written in Rust. Each participant uploads one stream, and the relay forwards it to everyone else in the room.

- Rooms, participants and routing live in memory, so it starts without Postgres, MySQL or Redis.
- The media transport is Sans-I/O, built on `str0m`, with no mutex on the packet hot path.
- Clients for the web, React Native and Windows desktop.
- Prebuilt binaries for Linux, macOS and Windows on the [releases page](https://github.com/Piyoxz/alviorelay/releases).

```sh
git clone https://github.com/Piyoxz/alviorelay.git && cd alviorelay
docker compose up -d                  # relay, Prometheus and Grafana
curl http://localhost:7880/health     # {"status":"healthy"}
```

## [alvio-ocr](https://github.com/Piyoxz/alvio-ocr)

<a href="https://github.com/Piyoxz/alvio-ocr"><img src="./assets/ocr.svg" width="100%" alt="A receipt being scanned and turned into text" /></a>

An OCR library for Rust, running PP-OCRv4 on ONNX Runtime. `recognize()` takes a file path or a URL, and `recognize_files()` works through a batch in parallel. It reads images and multi-page PDFs, returns text with word boxes and confidence, and downloads its models on first run.

## [Piyobot](https://github.com/IndonesianDev/whatsapp-bot)

<a href="https://github.com/IndonesianDev/whatsapp-bot/stargazers"><img src="https://img.shields.io/github/stars/IndonesianDev/whatsapp-bot?style=flat-square&label=stars&labelColor=1d1a16&color=FFC531" alt="Stars" /></a>
<a href="https://github.com/IndonesianDev/whatsapp-bot/forks"><img src="https://img.shields.io/github/forks/IndonesianDev/whatsapp-bot?style=flat-square&label=forks&labelColor=1d1a16&color=C4441C" alt="Forks" /></a>

A WhatsApp bot in Node.js for groups and private chats: sticker maker, media downloader, quizzes, reminders, prayer times and group moderation. Built with [SlavyanDesu](https://github.com/SlavyanDesu) and [VideFrelan](https://github.com/VideFrelan).

## More things I've built

| Project | What it does | Built with | |
| :-- | :-- | :-- | :-- |
| **Piyo-Tools** | Everyday utilities for developers. Currently my main web project. | React, Node.js | [Open](https://piyo-tools.vercel.app) |
| **Piyo Store** | Online store for buying and selling | React, Next.js | [Open](https://piyo-store.vercel.app) |
| **CV Generator** | Fill in a form, pick a template, get a CV | React, PDF.js | [Open](https://piyo-cv-generator.vercel.app) |
| **Piyo Downloader** | Saves videos from social platforms | Node.js, Express | [Open](https://piyodownloader.vercel.app) |
| **Perpustakaan Digital** | Library system with book search and online loans | PHP, MySQL | [Open](https://perpustakaan-sand.vercel.app) / [Code](https://github.com/Piyoxz/perpustakaan) |
| **Secreto v2** | Encrypted storage for private notes and data | | [Code](https://github.com/Piyoxz/Secreto-v2) |
| **Piyoflix** | Netflix-style interface for browsing movies | React | [Code](https://github.com/Piyoxz/piyoflix) |

## Background

| | |
| :-- | :-- |
| **2023 to now** | Developer, Traspac Makmur Sejahtera |
| **2023 to now** | D3 IT, Politeknik Elektronika Negeri Surabaya (PENS) |
| **2020 to 2023** | Software engineering, SMKN 2 Kota Bekasi |
| **Awards** | 1st place, Traspac internal IT competition. Finalist, LKS SMK West Java (web). |

**I work with** Rust, JavaScript, TypeScript, PHP, Python, Java, React, Vue, Next.js, Node.js, Express, Laravel, MySQL, PostgreSQL, MongoDB and Docker.

<img src="./profile-3d-contrib/profile-night-view.svg" width="100%" alt="3D view of my GitHub contributions over the past year" />
