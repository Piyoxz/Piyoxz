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

<p align="center">
  <a href="https://github.com/IndonesianDev/whatsapp-bot"><img src="./assets/card-piyobot.svg" width="49%" alt="Piyobot, a WhatsApp bot for groups and private chats" /></a>
  <a href="https://piyo-tools.vercel.app"><img src="./assets/card-tools.svg" width="49%" alt="Piyo-Tools, everyday utilities for developers" /></a>
  <a href="https://piyo-store.vercel.app"><img src="./assets/card-store.svg" width="49%" alt="Piyo Store, an online store" /></a>
  <a href="https://piyo-cv-generator.vercel.app"><img src="./assets/card-cv.svg" width="49%" alt="CV Generator" /></a>
  <a href="https://piyodownloader.vercel.app"><img src="./assets/card-downloader.svg" width="49%" alt="Piyo Downloader, saves videos from social platforms" /></a>
  <a href="https://github.com/Piyoxz/perpustakaan"><img src="./assets/card-library.svg" width="49%" alt="Perpustakaan Digital, book search and online loans" /></a>
  <a href="https://github.com/Piyoxz/Secreto-v2"><img src="./assets/card-secreto.svg" width="49%" alt="Secreto v2, encrypted storage for private notes" /></a>
  <a href="https://github.com/Piyoxz/piyoflix"><img src="./assets/card-piyoflix.svg" width="49%" alt="Piyoflix, a Netflix-style interface for browsing movies" /></a>
</p>

Piyobot is built with [SlavyanDesu](https://github.com/SlavyanDesu) and [VideFrelan](https://github.com/VideFrelan).

## What I work with

<img src="./assets/stack.svg" width="100%" alt="Languages: Rust, JavaScript, TypeScript, PHP, Python, Java. Frontend: React, Vue, Next.js, Tailwind CSS. Backend: Node.js, Express, Laravel. Data and tools: PostgreSQL, MySQL, MongoDB, Docker, Git." />

## Background

- **Now:** developer at Traspac Makmur Sejahtera, and D3 IT student at Politeknik Elektronika Negeri Surabaya (PENS)
- **Before:** software engineering at SMKN 2 Kota Bekasi, 2020 to 2023
- **Awards:** 1st place in Traspac's internal IT competition, and finalist at LKS SMK West Java (web)
