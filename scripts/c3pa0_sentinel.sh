#!/bin/bash
# C3PA0 Sentinel Core Routine
# Continuous integrity verification for VALORCHAIN-G Audit Bundle

TARGET="/deploy/audit/VALORCHAIN-G_AuditBundle_GHOST25_5152Ω_C3PA0.zip"
HASH="c3pa0a1a8f0b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9e72dff6c25e"

while true; do
  CURRENT=$(sha3sum -a 512 "$TARGET" | awk '{print $1}')
  
  if [ "$CURRENT" == "$HASH" ]; then
    echo "[OK] Integrity verified - $(date)"
  else
    echo "[ALERT] Hash mismatch detected! - $(date)"
    echo "Expected: $HASH"
    echo "Current:  $CURRENT"
  fi
  
  # Check every 6 hours (21600 seconds)
  sleep 21600
done
