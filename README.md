# VALOR-AI Transcendent Docker Stack

This repository contains the complete Dockerized deployment for the VALORAIPLUS Quantum Sovereign Stack.

## Quickstart

### Prerequisites
- Docker
- Docker Compose

### Execution
1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd <repository_name>
    ```
2.  **Bootstrap the environment:**
    The bootstrap script will create a new branch, commit the initial files, create a tag, and push to the remote repository.
    ```bash
    # (Optional) Review bootstrap script before running
    chmod +x bootstrap_codex_ghost25.sh
    ./bootstrap_codex_ghost25.sh
    ```
3.  **Deploy the stack:**
    After the bootstrap PR is merged, pull the changes to `main` and run the deployment script.
    ```bash
    git checkout main
    git pull origin main
    chmod +x deploy-transcendent.sh
    ./deploy-transcendent.sh
    ```

## Verification
After deployment, you can check the health of each service:
- **Fortran Core Genesis:** `curl http://localhost:1969/genesis`
- **Dashboard Health:** `curl http://localhost:8080/health`
- **GI-5152 Relay:** `curl http://localhost:5152/health`
- **Prometheus:** `curl http://localhost:9090/-/healthy`
- **Grafana:** `curl http://localhost:3000/api/health`

## Blockchain Anchoring
1.  **Generate Genesis Attestation:**
    ```bash
    chmod +x anchor-genesis.sh
    ./anchor-genesis.sh
    ```
2.  **Anchor to Blockchains:**
    This script will simulate anchoring and provide mock TXIDs.
    ```bash
    chmod +x scripts/anchor-opreturn-gi5152.sh
    ./scripts/anchor-opreturn-gi5152.sh ./genesis.attestation.txt
    ```
3.  **Update Manifest:**
    Manually update `deployment-manifest.json` with the real blockchain transaction IDs.
