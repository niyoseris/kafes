# 🚀 VPS Deployment Guide

Complete guide to deploy LLM Battle Arena to your VPS.

## 📋 Prerequisites

- A VPS running Ubuntu 20.04+ or Debian 11+
- SSH access to your VPS
- At least 4GB RAM (8GB recommended for running LLMs)
- At least 20GB free disk space

## 🎯 Quick Deployment (3 Steps)

### Step 1: Make deployment script executable

On your **local machine**:

```bash
cd /Users/niyoseris/Desktop/Python/kafes
chmod +x deploy-to-vps.sh setup-vps.sh start.sh
```

### Step 2: Upload to VPS

Replace `user` and `vps-ip` with your actual VPS credentials:

```bash
./deploy-to-vps.sh user@your-vps-ip
```

Example:
```bash
./deploy-to-vps.sh root@192.168.1.100
# or
./deploy-to-vps.sh ubuntu@mydomain.com
```

### Step 3: Setup on VPS

SSH into your VPS and run the setup script:

```bash
ssh user@your-vps-ip
cd kafes
bash setup-vps.sh
```

This will:
- ✅ Install Python, pip, and dependencies
- ✅ Install and configure Ollama
- ✅ Download AI models (llama2, mistral)
- ✅ Create virtual environment
- ✅ Install Python packages
- ✅ Create systemd service (auto-start on boot)
- ✅ Configure firewall
- ✅ Start the application

## 🌐 Access Your App

After setup completes, access your app at:

```
http://YOUR_VPS_IP:5001
```

Example: `http://192.168.1.100:5001`

## 📊 Monitoring & Management

### Check Application Status
```bash
sudo systemctl status kafes
```

### View Live Logs
```bash
sudo journalctl -u kafes -f
```

### Restart Application
```bash
sudo systemctl restart kafes
```

### Stop Application
```bash
sudo systemctl stop kafes
```

### Start Application
```bash
sudo systemctl start kafes
```

### Check Ollama Status
```bash
sudo systemctl status ollama
ollama list  # List downloaded models
```

## 🔧 Advanced: Using Domain Name with Nginx

If you want to use a domain name instead of IP:

### 1. Install Nginx
```bash
sudo apt-get install nginx
```

### 2. Configure Nginx
```bash
cd ~/kafes
sudo cp nginx-config.conf /etc/nginx/sites-available/kafes
sudo nano /etc/nginx/sites-available/kafes
# Replace YOUR_DOMAIN with your actual domain
```

### 3. Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/kafes /etc/nginx/sites-enabled/
sudo nginx -t  # Test configuration
sudo systemctl restart nginx
```

### 4. Optional: Add SSL (HTTPS)
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

Now access at: `https://yourdomain.com`

## 🔄 Updating Your App

When you make changes locally and want to update VPS:

```bash
# On local machine
./deploy-to-vps.sh user@your-vps-ip

# On VPS
ssh user@your-vps-ip
cd kafes
sudo systemctl restart kafes
```

## 📦 Installing Additional Models

SSH into VPS and run:

```bash
ollama pull codellama
ollama pull gemma
ollama pull phi
ollama pull neural-chat
```

List available models: https://ollama.com/library

## 🐛 Troubleshooting

### Application won't start
```bash
# Check logs
sudo journalctl -u kafes -n 50

# Check if port is in use
sudo lsof -i :5001

# Restart service
sudo systemctl restart kafes
```

### Ollama not responding
```bash
# Check Ollama status
sudo systemctl status ollama

# Restart Ollama
sudo systemctl restart ollama

# Test Ollama
curl http://localhost:11434/api/tags
```

### Can't access from browser
```bash
# Check firewall
sudo ufw status

# Open port if needed
sudo ufw allow 5001/tcp

# Check if app is listening
sudo netstat -tulpn | grep 5001
```

### Out of memory
```bash
# Check memory usage
free -h

# Kill specific model if needed
pkill -f "ollama.*llama2"

# Consider using smaller models or upgrading VPS
```

## 🔒 Security Recommendations

1. **Change SSH port** from default 22
2. **Use SSH keys** instead of passwords
3. **Setup fail2ban** to prevent brute force attacks
4. **Keep system updated**: `sudo apt-get update && sudo apt-get upgrade`
5. **Use UFW firewall** (already configured by setup script)
6. **Consider adding basic auth** if exposing publicly
7. **Use HTTPS** with Let's Encrypt SSL

## 💾 Backup

Important files to backup:
```bash
cd ~/kafes
tar -czf kafes-backup.tar.gz backend/
```

## 📈 Performance Tips

1. **Use production WSGI server** (optional):
   ```bash
   pip install gunicorn
   # Edit systemd service to use gunicorn
   ```

2. **Increase model loading speed**:
   - Use SSD storage
   - Increase RAM
   - Use smaller models for faster responses

3. **Monitor resources**:
   ```bash
   htop  # Install with: sudo apt-get install htop
   ```

## 🎮 You're Done!

Your LLM Battle Arena is now running on VPS! 

Access it at: `http://YOUR_VPS_IP:5001`

Start battles and watch AI models try to hack each other! 🥊🔥
