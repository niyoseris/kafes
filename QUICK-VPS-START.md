# ⚡ Quick VPS Deployment

## 🚀 3 Commands to Deploy

### 1️⃣ On Local Machine
```bash
cd /Users/niyoseris/Desktop/Python/kafes
./deploy-to-vps.sh user@YOUR_VPS_IP
```

### 2️⃣ On VPS
```bash
cd kafes
bash setup-vps.sh
```

### 3️⃣ Open Browser
```
http://YOUR_VPS_IP:5001
```

## ✅ Done!

---

## 📝 Example Full Workflow

```bash
# Local machine
cd /Users/niyoseris/Desktop/Python/kafes
./deploy-to-vps.sh root@192.168.1.100

# VPS (after SSH)
cd kafes
bash setup-vps.sh

# Wait 5-10 minutes for setup (downloading models)
# Then open browser: http://192.168.1.100:5001
```

---

## 🔧 Common Commands After Deploy

```bash
# Check status
sudo systemctl status kafes

# View logs
sudo journalctl -u kafes -f

# Restart
sudo systemctl restart kafes

# List AI models
ollama list

# Download more models
ollama pull codellama
```

---

## 🌐 Using Domain Name

1. Point your domain A record to VPS IP
2. On VPS:
   ```bash
   sudo apt-get install nginx certbot python3-certbot-nginx
   sudo cp ~/kafes/nginx-config.conf /etc/nginx/sites-available/kafes
   sudo nano /etc/nginx/sites-available/kafes  # Edit YOUR_DOMAIN
   sudo ln -s /etc/nginx/sites-available/kafes /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl restart nginx
   sudo certbot --nginx -d yourdomain.com
   ```
3. Access: `https://yourdomain.com`

---

## 🆘 Quick Troubleshooting

**App not accessible?**
```bash
sudo ufw allow 5001/tcp
sudo systemctl restart kafes
```

**Ollama not working?**
```bash
sudo systemctl restart ollama
curl http://localhost:11434/api/tags
```

**See detailed errors?**
```bash
sudo journalctl -u kafes -n 100
```

---

## 📊 Requirements

- VPS: Ubuntu 20.04+ / Debian 11+
- RAM: 4GB minimum (8GB recommended)
- Disk: 20GB free space
- Ports: 5001, 11434

That's it! Happy battling! 🥊
