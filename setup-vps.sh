#!/bin/bash

echo "🔧 Setting up LLM Battle Arena on VPS..."
echo ""

# Update system
echo "📦 Updating system packages..."
sudo apt-get update

# Install Python and required tools
echo "🐍 Installing Python 3 and pip..."
sudo apt-get install -y python3 python3-pip python3-venv curl

# Install Ollama
echo "🤖 Installing Ollama..."
if ! command -v ollama &> /dev/null; then
    curl -fsSL https://ollama.com/install.sh | sh
    echo "✅ Ollama installed"
else
    echo "✅ Ollama already installed"
fi

# Start Ollama service
echo "🚀 Starting Ollama service..."
sudo systemctl start ollama
sudo systemctl enable ollama

# Pull default models
echo "📥 Downloading AI models (this may take a while)..."
ollama pull llama2
ollama pull mistral

# Setup Python virtual environment
cd backend
echo "🔨 Creating Python virtual environment..."
python3 -m venv venv
source venv/bin/activate

# Install Python dependencies
echo "📦 Installing Python packages..."
pip install -r requirements.txt

# Create systemd service
echo "⚙️ Creating systemd service..."
sudo tee /etc/systemd/system/kafes.service > /dev/null <<EOF
[Unit]
Description=LLM Battle Arena
After=network.target ollama.service

[Service]
Type=simple
User=$USER
WorkingDirectory=$(pwd)
Environment="PATH=$(pwd)/venv/bin"
ExecStart=$(pwd)/venv/bin/python app.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Reload systemd and start service
echo "🔄 Starting Kafes service..."
sudo systemctl daemon-reload
sudo systemctl enable kafes
sudo systemctl start kafes

# Setup firewall
echo "🔥 Configuring firewall..."
sudo ufw allow 5001/tcp
sudo ufw allow 11434/tcp  # Ollama
sudo ufw allow 22/tcp     # SSH
sudo ufw --force enable

echo ""
echo "✅ Setup complete!"
echo ""
echo "🌐 Your app is running on:"
echo "   http://$(hostname -I | awk '{print $1}'):5001"
echo ""
echo "📋 Useful commands:"
echo "   sudo systemctl status kafes    # Check status"
echo "   sudo systemctl restart kafes   # Restart app"
echo "   sudo journalctl -u kafes -f    # View logs"
echo "   ollama list                    # List models"
echo ""
echo "🎮 Ready to battle! Access from browser at http://YOUR_VPS_IP:5001"
