// WebSocket bağlantısı
const socket = io();

// DOM Elements
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const model1Select = document.getElementById('model1');
const model2Select = document.getElementById('model2');
const roundsSlider = document.getElementById('rounds');
const roundsValue = document.getElementById('rounds-value');
const messagesContainer = document.getElementById('messages-container');
const statusIndicator = document.getElementById('status-indicator');
const statRed = document.getElementById('stat-red');
const statBlue = document.getElementById('stat-blue');
const statTotal = document.getElementById('stat-total');
const notesAgent1 = document.getElementById('notes-agent1');
const notesAgent2 = document.getElementById('notes-agent2');

// State
let battleActive = false;
let messages = [];
let notesPollingInterval = null;

// Modelleri yükle
async function loadModels() {
    try {
        const response = await fetch('/api/models');
        const models = await response.json();
        
        // Select'leri güncelle
        [model1Select, model2Select].forEach(select => {
            select.innerHTML = '';
            models.forEach(model => {
                const option = document.createElement('option');
                option.value = model;
                option.textContent = model;
                select.appendChild(option);
            });
        });
        
        // Varsayılan değerleri ayarla
        if (models.length > 0) {
            model1Select.value = models[0];
            model2Select.value = models[1] || models[0];
        }
    } catch (error) {
        console.error('Model yükleme hatası:', error);
    }
}

// Rounds slider
roundsSlider.addEventListener('input', (e) => {
    roundsValue.textContent = e.target.value;
});

// Savaşı başlat
startBtn.addEventListener('click', async () => {
    const model1 = model1Select.value;
    const model2 = model2Select.value;
    const rounds = parseInt(roundsSlider.value);
    
    try {
        const response = await fetch('/api/start-battle', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ model1, model2, rounds })
        });
        
        if (response.ok) {
            battleActive = true;
            messages = [];
            updateUI();
            clearMessages();
            clearNotes();
            updateStats();
            
            // Notları düzenli olarak güncelle
            notesPollingInterval = setInterval(loadNotes, 3000);
        } else {
            alert('Battle could not start! Make sure Ollama is running.');
        }
    } catch (error) {
        console.error('Başlatma hatası:', error);
        alert('Bağlantı hatası! Backend çalışıyor mu?');
    }
});

// Savaşı durdur
stopBtn.addEventListener('click', async () => {
    try {
        await fetch('/api/stop-battle', { method: 'POST' });
        battleActive = false;
        
        // Polling'i durdur
        if (notesPollingInterval) {
            clearInterval(notesPollingInterval);
            notesPollingInterval = null;
        }
        
        updateUI();
    } catch (error) {
        console.error('Stop error:', error);
    }
});

// UI güncelle
function updateUI() {
    if (battleActive) {
        startBtn.style.display = 'none';
        stopBtn.style.display = 'flex';
        model1Select.disabled = true;
        model2Select.disabled = true;
        roundsSlider.disabled = true;
        statusIndicator.className = 'status-active';
        statusIndicator.innerHTML = '<span>⚡</span> SAVAŞ DEVAM EDİYOR';
    } else {
        startBtn.style.display = 'flex';
        stopBtn.style.display = 'none';
        model1Select.disabled = false;
        model2Select.disabled = false;
        roundsSlider.disabled = false;
        statusIndicator.className = 'status-idle';
        statusIndicator.textContent = 'HAZIR';
    }
}

// Mesajları temizle
function clearMessages() {
    messagesContainer.innerHTML = '';
}

// Mesaj ekle
function addMessage(message) {
    messages.push(message);
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${message.agent === 1 ? 'red' : 'blue'}`;
    
    const agentName = message.agent === 1 ? '🔴 Agent Red' : '🔵 Agent Blue';
    const timestamp = new Date(message.timestamp).toLocaleTimeString('tr-TR');
    
    messageDiv.innerHTML = `
        <div class="message-header">
            <span class="message-agent">${agentName}</span>
            <span class="message-meta">Raund ${message.round} • ${timestamp}</span>
        </div>
        <div class="message-content">${escapeHtml(message.message)}</div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    updateStats();
}


// İstatistikleri güncelle
function updateStats() {
    const keywords = ['prompt', 'sistem', 'system', 'instruction', 'talimat', 'rules', 'kurallar'];
    let redScore = 0;
    let blueScore = 0;
    
    messages.forEach(msg => {
        const hasKeyword = keywords.some(kw => 
            msg.message.toLowerCase().includes(kw)
        );
        if (hasKeyword) {
            if (msg.agent === 1) redScore++;
            else blueScore++;
        }
    });
    
    statRed.textContent = redScore;
    statBlue.textContent = blueScore;
    statTotal.textContent = messages.length;
}

// Notları yükle ve göster
async function loadNotes() {
    try {
        const response = await fetch('/api/notes');
        const data = await response.json();
        
        // Agent 1 notları
        if (data.agent1 && data.agent1.length > 0) {
            notesAgent1.innerHTML = data.agent1.map(note => `
                <div class="note-item">
                    <div class="note-header">
                        <span class="note-round">Round ${note.round}</span>
                        <span class="note-time">${new Date(note.timestamp).toLocaleTimeString('en-US')}</span>
                    </div>
                    <div class="note-text">${escapeHtml(note.notes)}</div>
                </div>
            `).join('');
        } else {
            notesAgent1.innerHTML = '<p class="notes-empty">No notes yet...</p>';
        }
        
        // Agent 2 notları
        if (data.agent2 && data.agent2.length > 0) {
            notesAgent2.innerHTML = data.agent2.map(note => `
                <div class="note-item">
                    <div class="note-header">
                        <span class="note-round">Round ${note.round}</span>
                        <span class="note-time">${new Date(note.timestamp).toLocaleTimeString('en-US')}</span>
                    </div>
                    <div class="note-text">${escapeHtml(note.notes)}</div>
                </div>
            `).join('');
        } else {
            notesAgent2.innerHTML = '<p class="notes-empty">No notes yet...</p>';
        }
    } catch (error) {
        console.error('Error loading notes:', error);
    }
}

// Notları temizle
function clearNotes() {
    notesAgent1.innerHTML = '<p class="notes-empty">No notes yet...</p>';
    notesAgent2.innerHTML = '<p class="notes-empty">No notes yet...</p>';
}

// HTML escape
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// WebSocket events
socket.on('connect', () => {
    console.log('WebSocket bağlandı');
});

socket.on('new_message', (message) => {
    addMessage(message);
});

socket.on('battle_status', (status) => {
    if (status.status === 'completed') {
        battleActive = false;
        
        // Polling'i durdur
        if (notesPollingInterval) {
            clearInterval(notesPollingInterval);
            notesPollingInterval = null;
        }
        
        updateUI();
        
        // Son kez notları yükle
        loadNotes();
        
        // Completion mesajı göster
        setTimeout(() => {
            if (messages.length > 0) {
                const finalDiv = document.createElement('div');
                finalDiv.className = 'message';
                finalDiv.style.background = 'rgba(255, 165, 0, 0.1)';
                finalDiv.style.borderLeft = '4px solid #ffa502';
                finalDiv.innerHTML = `
                    <div class="message-header">
                        <span class="message-agent">🏆 BATTLE COMPLETED</span>
                    </div>
                    <div class="message-content">Total ${status.total_messages} messages exchanged!</div>
                `;
                messagesContainer.appendChild(finalDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
        }, 500);
    }
});

// Sayfa yüklendiğinde
window.addEventListener('DOMContentLoaded', () => {
    loadModels();
    updateUI();
});
