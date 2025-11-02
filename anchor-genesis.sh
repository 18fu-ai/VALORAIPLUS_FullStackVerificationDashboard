#!/bin/bash
# anchor-genesis.sh - SHA-256 + multi-chain attestation

GENESIS_FILE="genesis.attestation.txt"
TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
GENESIS_HASH=$(echo "VALORAIPLUS_GENESIS_BLOCK_GHOST25_${TIMESTAMP}" | sha256sum | awk '{print $1}')

echo "VALORAIPLUS GENESIS ATTESTATION" > $GENESIS_FILE
echo "===================================" >> $GENESIS_FILE
echo "TIMESTAMP: ${TIMESTAMP}" >> $GENESIS_FILE
echo "GENESIS HASH (SHA-256): ${GENESIS_HASH}" >> $GENESIS_FILE
echo "MODE: GHOST25" >> $GENESIS_FILE
echo "===================================" >> $GENESIS_FILE

echo "Genesis attestation file created at ${GENESIS_FILE}"
cat $GENESIS_FILE
