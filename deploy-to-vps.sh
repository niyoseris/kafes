#!/bin/bash

# VPS Deployment Script
# Usage: ./deploy-to-vps.sh user@your-vps-ip

if [ -z "$1" ]; then
    echo "Usage: ./deploy-to-vps.sh user@vps-ip"
    exit 1
fi

VPS_HOST=$1
REMOTE_DIR="/home/$(echo $1 | cut -d@ -f1)/kafes"

echo "🚀 Deploying to VPS: $VPS_HOST"
echo "📁 Remote directory: $REMOTE_DIR"
echo ""

# Create remote directory
echo "📦 Creating remote directory..."
ssh $VPS_HOST "mkdir -p $REMOTE_DIR"

# Upload files (excluding venv, cache, etc.)
echo "📤 Uploading files..."
rsync -avz --progress \
    --exclude 'venv' \
    --exclude '__pycache__' \
    --exclude '*.pyc' \
    --exclude '.DS_Store' \
    --exclude '.git' \
    --exclude 'node_modules' \
    ./ $VPS_HOST:$REMOTE_DIR/

echo ""
echo "✅ Files uploaded successfully!"
echo ""
echo "🔧 Next steps on VPS:"
echo "1. SSH into VPS: ssh $VPS_HOST"
echo "2. cd $REMOTE_DIR"
echo "3. Run: bash setup-vps.sh"
