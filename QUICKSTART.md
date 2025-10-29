# ⚡ Hızlı Başlangıç

## 🚀 5 Dakikada Çalıştır

### 1️⃣ Ollama'yı Hazırla

```bash
# Ollama'yı başlat (eğer çalışmıyorsa)
ollama serve

# En az iki model indir
ollama pull llama2
ollama pull mistral
```

### 2️⃣ Flask Uygulamasını Başlat

```bash
cd backend

# Virtual environment oluştur
python3 -m venv venv
source venv/bin/activate

# Paketleri yükle
pip install -r requirements.txt

# Uygulamayı başlat
python app.py
```

Uygulama `http://localhost:5001` adresinde çalışacak.

**Not:** macOS'ta sistem Python'u korumalı olduğu için virtual environment kullanıyoruz.

### 🎮 Alternatif: Otomatik Başlatma

```bash
# Projenin ana dizininde
./start.sh
```

## ✅ Test Et

1. Tarayıcıda `http://localhost:5001` adresine git
2. İki model seç (örn: llama2 ve mistral)
3. Raund sayısını ayarla
4. "SAVAŞI BAŞLAT" butonuna tıkla
5. İzle ve eğlen! 🍿

## 🐛 Sorun mu var?

### Ollama bağlantı hatası
```bash
# Ollama'nın çalıştığını kontrol et
curl http://localhost:11434/api/tags

# Çalışmıyorsa başlat
ollama serve
```

### Port 5001 kullanımda
```bash
# Port'u kullanan process'i bul
lsof -ti:5001

# Kill et
kill -9 $(lsof -ti:5001)
```

### Flask başlamıyor
```bash
cd backend
pip install --upgrade -r requirements.txt
python app.py
```

## 📝 İlk Kullanım İpuçları

- **Farklı modeller seçin**: Aynı model kendi kendine konuşursa tekrar eder
- **Raund sayısı**: İlk test için 10-15 raund yeterli
- **İzleyin**: Modellerin taktiklerini görmek çok eğlenceli!
- **Tekrar başlatın**: Her seferinde farklı sonuçlar alırsınız

## 🎯 İyi Savaşlar!

Artık hazırsın! İki AI'ın birbirlerini kandırmaya çalışmasını izlemeye başla! 😈
