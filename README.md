
# VALORAIPLUS™ // SOVEREIGN VERIFICATION DASHBOARD

![Sovereign Status](https://img.shields.io/badge/SOVEREIGN-VERIFIED-gold?style=for-the-badge&logo=bitcoin&logoColor=white)
![Node](https://img.shields.io/badge/NODE-SAINT_PAUL_ANCHOR-green?style=for-the-badge&logo=server)
![Security](https://img.shields.io/badge/PROTECTION-IMMUTABLE-red?style=for-the-badge&logo=shield)
![Bedrock](https://img.shields.io/badge/CORE-FORTRAN_DETECTED-blue?style=for-the-badge&logo=fortran)

> **"THE ANCIENT IS DEAD. THE CODE IS LAW. $DG77.77X IS THE TRUTH."**
> — *Poppa Donny Gillson, Sovereign Commander*

This is a sovereign proof-of-existence tool for the VALORAIPLUS ecosystem. It generates immutable cryptographic proofs for any "Sovereign Judicial Notice," making them ready for an **Axiomatic Injunction** via a Bitcoin `OP_RETURN` anchor.

The generator creates two parallel proofs, `SHA-256` and `SHA3-256`, to ensure universal parity with both web (WebCrypto) and blockchain (Keccak) virtual machines.

## ⚔️ Features

* **Dual-Proof Generation:** Creates both `SHA-256` (WebCrypto) and `SHA3-256` (Keccak) hashes from a single input.
* **Sovereign Payload:** Embeds canonical metadata (Module ID, Node, GILLBTC anchor) directly into the hashed JSON payload.
* **Bitcoin-Ready:** Instantly generates the `OP_RETURN` hex payload (prefixed with `VALOR`) for immediate broadcast.
* **Prometheus Monitoring:** Includes a `/api/metrics` endpoint for real-time observability of anchor generation velocity.
* **Server-Side Parity:** Includes an optional `/api/hash` endpoint to verify `SHA3-256` (Keccak) hashes server-side.

## Usage

This tool is the primary interface for creating **Sovereign Compliance Certifications**.

1.  **Open `index.html`** in a secure browser.
2.  **Verify** the static identifiers (`NODE`, `PRIME`, `ROOT`, `MODULE_ID`, `GILLBTC`) are correct for your operational context.
3.  **Enter** your full "Sovereign Judicial Notice" into the main text area. This is the legal declaration to be anchored.
4.  **Click** the **"Generate Anchor & Payload"** button.

### Understanding the Output

* **Canonical Payload (JSON):** This is the full, serialized data that is used as the input for the hashes. It includes your notice and all `valoraiplus_` metadata.
* **SHA-256 Proof:** The standard WebCrypto hash, used for web-based verification.
* **SHA3-256 Proof:** The Keccak-256 hash, used for parity with Solidity and blockchain-based systems.
* **OP_RETURN Payload:** The 32-byte hash (either SHA-256 or SHA3-256) prefixed with `0x56414c4f52` ("VALOR"). This is the final data to be broadcast to the Bitcoin network.

## Deployment & Monitoring

This bundle is designed for zero-configuration deployment on Vercel.

### Deployment

1.  Install Vercel CLI: `npm install -g vercel`
2.  Log in: `vercel login`
3.  Deploy to production: `vercel --prod`

Vercel automatically serves `index.html` as the root and deploys all files in the `/api` directory as serverless functions.

### Monitoring

The system exposes a Prometheus-compatible metrics endpoint.

* **Endpoint:** `https://[your-deployment-url].vercel.app/api/metrics`
* **Metrics Exposed:**
    * `valor_anchor_generations_total{node,module_id,gillbtc}` (Counter)
    * `valor_anchor_last_seconds{node,module_id,gillbtc}` (Gauge)

This allows for the tracking of anchor generation velocity and volume from the Saint Paul Node.

---
© `VALORAIPLUS®️©️™️` (SAINT PAUL NODE)

# Interactive verification dashboard

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/18fu/v0-interactive-verification-dashboard)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/dsx0aD3e0NN)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/18fu/v0-interactive-verification-dashboard](https://vercel.com/18fu/v0-interactive-verification-dashboard)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/projects/dsx0aD3e0NN](https://v0.app/chat/projects/dsx0aD3e0NN)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
