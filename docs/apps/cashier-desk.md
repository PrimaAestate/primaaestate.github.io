---
title: Cashier Desk
description: "A fast, offline-first POS, ordering kiosk, and kitchen queue app for iPad and iPhone."
head:
  - [meta, { property: og:type, content: website }]
  - [meta, { property: og:title, content: "Cashier Desk | Prima Aestate" }]
  - [meta, { property: og:description, content: "A fast, offline-first POS, ordering kiosk, and kitchen queue app for iPad and iPhone." }]
  - [meta, { property: og:url, content: "https://www.primaaestate.cloud/apps/cashier-desk" }]
  - [meta, { property: og:image, content: "https://www.primaaestate.cloud/img/apps/cashier-desk/og.jpg" }]
  - [meta, { property: og:image:width, content: "1200" }]
  - [meta, { property: og:image:height, content: "630" }]
  - [meta, { name: twitter:card, content: summary_large_image }]
  - [meta, { name: twitter:title, content: "Cashier Desk | Prima Aestate" }]
  - [meta, { name: twitter:description, content: "A fast, offline-first POS, ordering kiosk, and kitchen queue app for iPad and iPhone." }]
  - [meta, { name: twitter:image, content: "https://www.primaaestate.cloud/img/apps/cashier-desk/og.jpg" }]
---

<script setup>
import Changelog from '../components/Changelog.vue';
import changelog from '../data/changelogs/cashier-desk.json';
import sharedServerUpdates from '../data/server-updates/shared.json';
</script>

<div class="app-hero">
  <img class="app-icon" src="/img/apps/cashier-desk/icon.png" alt="Cashier Desk icon" />
  <div>
    <h1>Cashier Desk</h1>
    <p class="app-pitch">A fast, offline-first POS, ordering kiosk, and kitchen queue app for iPad and iPhone.</p>
    <a class="app-store-btn" href="https://apps.apple.com/us/app/cashier-desk/id6478970861" target="_blank" rel="noopener">Download on the App Store</a>
  </div>
</div>

## Features

- Adaptive POS layout: split-screen ordering on iPad and streamlined checkout bar on iPhone
- Customer & Merchant modes with Face ID or passcode lock to protect back-office settings
- Live kitchen queue with order numbers, tap-to-check items, quick notes, edit, and refund
- Nearby multi-device sync over local network: pair a host POS with Kitchen Displays or iPad Ordering Kiosks
- 58mm Bluetooth ESC/POS thermal receipt printing
- Visual 4:3 menu cards with custom categories, search, drag-to-reorder, live stock control, and AI dish photo studio
- Cost, daily expense, and net profit ledger with revenue charts and one-tap CSV export

## Screenshots

<div class="app-shots">
  <img src="/img/apps/cashier-desk/shot-1.jpg" alt="Cashier Desk screenshot: Tap to order, check out fast" loading="lazy" />
  <img src="/img/apps/cashier-desk/shot-2.jpg" alt="Cashier Desk screenshot: Live kitchen queue, synced nearby" loading="lazy" />
  <img src="/img/apps/cashier-desk/shot-3.jpg" alt="Cashier Desk screenshot: Visual menu and live stock control" loading="lazy" />
  <img src="/img/apps/cashier-desk/shot-4.jpg" alt="Cashier Desk screenshot: Revenue and profit charts" loading="lazy" />
  <img src="/img/apps/cashier-desk/shot-5.jpg" alt="Cashier Desk screenshot: Saved receipts in dark mode" loading="lazy" />
</div>

## What's New

<Changelog :items="changelog" :shared-items="sharedServerUpdates" app="cashier-desk" />
