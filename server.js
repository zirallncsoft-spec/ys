const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 8080;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
// JSON 본문 크기 제한을 늘려줍니다 (데이터가 많아질 경우 대비)
app.use(express.json({ limit: '50mb' }));

// 정적 파일(HTML, CSS, JS) 서빙
app.use(express.static(__dirname));

// 데이터 불러오기 API
app.get('/api/records', (req, res) => {
    if (!fs.existsSync(DATA_FILE)) {
        return res.json([]);
    }
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        res.json(JSON.parse(data || '[]'));
    } catch (e) {
        console.error('Data read error:', e);
        res.json([]);
    }
});

// 데이터 저장하기 API
app.post('/api/records', (req, res) => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(req.body, null, 2), 'utf8');
        res.json({ success: true });
    } catch (e) {
        console.error('Data write error:', e);
        res.status(500).json({ success: false, error: e.message });
    }
});

// 기본 경로 접속 시 ai-time-tracker.html 반환
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'ai-time-tracker.html'));
});

// 모든 IP에서 접속 가능하도록 0.0.0.0 바인딩
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n=========================================`);
    console.log(`🚀 서버가 실행되었습니다!`);
    console.log(`👉 호스트 컴퓨터 접속: http://localhost:${PORT}`);
    console.log(`👉 다른 컴퓨터에서 공유 접속: http://<현재_컴퓨터의_IP_주소>:${PORT}`);
    console.log(`=========================================\n`);
});
