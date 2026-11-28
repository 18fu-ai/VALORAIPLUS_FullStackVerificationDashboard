# VALORAIPLUS Verification Backend

A small Node/Express API that implements the verifiable parts of the VALORAIPLUS blueprints. Every status it reports is computed from a live check when you ask for it. Nothing is hard-coded as "verified."

## Blueprint mapping

| Blueprint component | What this backend does |
|---|---|
| SGAU Security Engine / mTLS Gateway | All writes require an `x-api-key` header. If `API_KEY` is unset, writes are refused. (TLS is provided by the host.) |
| Immutable Evidence Logs | Stores each uploaded file under its SHA-256 hash and re-hashes every file on each `/api/status` call. |
| Four-category evidence classification | Each file must be one of `document`, `audio-video`, `communication`, `financial-record`. |
| Audit Logs Synthesis (Evidence Chain Preservation) | An append-only log where each entry commits to the previous entry's hash. Edits or deletions show up as `broken`. |
| Merkle-rooted Ledger | A SHA-256 Merkle root over all evidence hashes, with an inclusion proof per file. |
| Merkle Root Anchor (Bitcoin Core) / OpenTimestamps | Submits the Merkle root to the public OpenTimestamps calendars. It reports `pending` until the stamp is committed into a real Bitcoin block (usually a few hours), then `bitcoin-confirmed`. |
| IPFS Pinning | Optional, through Pinata when `PINATA_JWT` is set. Otherwise it reports `not-configured`. |

Blueprint elements that have no software equivalent (for example the 14D core, Navier-Stokes cooling, quantum lattice, and token mesh) are not implemented, and the API makes no claims about them.

## What this does and does not prove

- A registered SHA-256 proves a file is byte-for-byte identical to what was uploaded.
- A `bitcoin-confirmed` anchor proves the Merkle root, and so every file in it, existed no later than that block's time.
- It does not prove who made a file, whether its contents are true, or that anything was legally served. Admissibility is decided by the court.

## API

Codex Part III mapping: the manifest (Articles I, II and V), private receipts, custody, corrections and review (Article III), and Safe Mode (Article IV). Modules without an activation record (Oracle Monitor, TNAP Treasury Executor, Macro Governor, DAO Governance Registry) appear in the manifest as `not-activated` and have no endpoints.

Access levels: **public**, **receipt** (`x-receipt-token` header, or the operator key), **operator** (`x-api-key` header).

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/health` | public | Liveness and storage check |
| GET | `/api/status` | public | Live status of every component, including Safe Mode |
| GET | `/api/metrics` | public | Real server memory, uptime, load, and counts |
| GET | `/api/manifest` | public | ML-DSA-44-signed module manifest and activation record |
| GET | `/api/manifest/history` | public | Every manifest version published |
| POST | `/api/verify` | public | Multipart `file`: registered or not, plus anchoring state (no identifiers) |
| GET | `/api/merkle` | public | Current Merkle root |
| GET | `/api/anchors`, `/api/anchors/:id/ots` | public | Evidence-root history (roots only) and `.ots` proofs |
| GET | `/api/audit/verify` | public | Recompute the audit chain (counts only) |
| GET | `/api/safe-mode` | public | Current halts |
| GET | `/api/receipts/:id` | receipt | The signed receipt, anchoring and inclusion proof, custody, corrections, reviews |
| POST | `/api/receipts/:id/corrections` | receipt | With `file`: a corrected version linked to the original. Without: a challenge to a custody entry. `reason` is required |
| POST | `/api/receipts/:id/review` | receipt | Request human review (`reason`) |
| POST | `/api/evidence` | operator | Multipart: `file`, `category`, optional `description`, `assertedDate`, `pin=true`. Returns the receipt token once |
| GET | `/api/evidence` | operator | Full private registry |
| POST | `/api/receipts/:id/custody` | operator | Add a custody event (`event`, `note`) |
| GET/POST | `/api/corrections`, `/api/corrections/:id/disposition` | operator | Review queue: `accepted`, `rejected` or `resolved` |
| GET/POST | `/api/reviews`, `/api/reviews/:id/disposition` | operator | Same, for review requests |
| POST | `/api/anchors`, `/api/anchors/:id/upgrade` | operator | Anchor the current root (records `failed` if the calendars can't be reached) and check for Bitcoin confirmation |
| GET | `/api/audit` | operator | Full audit log |
| POST | `/api/safe-mode`, `/api/safe-mode/:op/restart` | operator | Halt `registration` or `anchoring` (`rule`, `reviewAuthority`, `lastReliableObservation`). Restart needs `authorization` and a passing fresh integrity check |

Receipts keep `receivedAt` (when the registry got the file) separate from `assertedDate` (a date someone claims, which is not verified). Anchoring halts automatically if any stored file fails its re-hash. Receipt retrieval keeps working during every halt.

Signing key: set `SIGNING_SEED` (64 hex characters) to keep the same ML-DSA-44 key across hosts. Otherwise a seed is generated once and stored in `DATA_DIR`. Back it up: losing it means new receipts are signed with a new key.

Anyone can check a downloaded `.ots` proof independently with the official client: `ots verify merkle-root-<root>.ots -d <root>`.

## Run locally

```bash
cd backend
npm ci
API_KEY=change-me ALLOWED_ORIGINS=http://localhost:3000 npm start
npm test
```

## Deploy (Render)

1. On Render, choose **New > Blueprint** and select this repo. It will read `render.yaml`.
2. Set `ALLOWED_ORIGINS` to your dashboard's URL, for example `https://your-site.vercel.app`.
3. Copy the generated `API_KEY` and keep it private. Never put it in front-end code.
4. In the dashboard project, set `NEXT_PUBLIC_API_URL` to the Render URL and redeploy.
5. Run `curl https://<render-url>/health`.

The persistent disk (`/var/data`) requires a paid Render instance. Without it, evidence is lost on every redeploy.

| Env var | Default | Purpose |
|---|---|---|
| `PORT` | 8080 | Listen port |
| `API_KEY` | (none) | Required for writes |
| `ALLOWED_ORIGINS` | (none) | Comma-separated browser origins allowed by CORS |
| `DATA_DIR` | `./data` | Storage location |
| `PINATA_JWT` | (none) | Turns on IPFS pinning |
| `MAX_UPLOAD_MB` | 200 | Upload size limit |
| `SIGNING_SEED` | (generated) | 64-hex seed for the ML-DSA-44 signing key |

## Front end (`frontend/index.html`)

This is a single-file console built on the original ValorAiPlus Unified UIX layout. Every panel reads from this API:

- **Header:** a real `/health` check every 30 seconds. It shows UNAVAILABLE when the backend can't be reached.
- **Server Telemetry:** real numbers from `/api/metrics`.
- **Component Status:** real results from `/api/status`.
- **Bitcoin Anchoring:** real OpenTimestamps anchors, with the "Check confirmation" and "Download .ots" buttons.
- **Evidence Registry:** register a file (needs the operator key) and a public "is this exact file registered?" check.
- **Event Stream:** real request results, plus the server's audit log and a chain check.

To set the backend URL, use Settings, a `?api=https://...` link, or `window.VALOR_API_URL`. The operator key is kept only in the browser tab (sessionStorage) and is never written into the page. All server data is displayed with `textContent`, so a malicious filename can't inject script.

You can host the page anywhere (Vercel, Netlify, GitHub Pages). Add that site's origin to the backend's `ALLOWED_ORIGINS`.
