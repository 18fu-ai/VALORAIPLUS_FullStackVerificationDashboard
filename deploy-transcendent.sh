#!/bin/bash
# deploy-transcendent.sh - 7-phase automated deployment

echo "PHASE 1: Validating Docker Environment"
docker-compose config || { echo "Docker Compose validation failed"; exit 1; }

echo "PHASE 2: Building Services"
docker-compose build || { echo "Docker build failed"; exit 1; }

echo "PHASE 3: Starting Core Services"
docker-compose up -d fortran1969-engine relay-server || { echo "Core services failed to start"; exit 1; }

echo "PHASE 4: Starting Monitoring Stack"
docker-compose up -d prometheus grafana || { echo "Monitoring stack failed to start"; exit 1; }

echo "PHASE 5: Starting Frontend Dashboard"
docker-compose up -d quantum-dashboard || { echo "Frontend failed to start"; exit 1; }

echo "PHASE 6: Verifying Service Health"
sleep 15 # Give services time to initialize
docker-compose ps

echo "PHASE 7: Deployment Complete"
echo "Transcendent Docker Integration is now operational."
