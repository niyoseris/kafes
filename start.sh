#!/bin/bash

echo "🥊 LLM KAFES DÖVÜŞÜ - Başlatılıyor..."
echo ""

# Ollama kontrolü
if ! command -v ollama &> /dev/null; then
    echo "❌ Ollama bulunamadı! Lütfen Ollama'yı kurun:"
    echo "   brew install ollama"
    exit 1
fi

# Ollama servis kontrolü
if ! curl -s http://localhost:11434/api/tags > /dev/null 2>&1; then
    echo "⚠️  Ollama servisi çalışmıyor. Başlatılıyor..."
    ollama serve &
    sleep 3
fi

echo "✅ Ollama servisi aktif"
echo ""

# Backend başlat
echo "🚀 Flask uygulaması başlatılıyor (Port 5001)..."
cd backend

# Virtual environment kontrolü
if [ ! -d "venv" ]; then
    echo "📦 Virtual environment oluşturuluyor..."
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
else
    source venv/bin/activate
fi

echo "✅ Paketler yüklü"
echo ""
python app.py

# Cleanup on exit
echo ""
echo "🛑 Uygulama durduruluyor..."
