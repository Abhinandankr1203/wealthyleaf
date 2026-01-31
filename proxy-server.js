// Simple CORS Proxy Server for WealthyLeaf
const express = require('express');
const cors = require('cors');
const https = require('https');

const app = express();
const PORT = 3001;

// Enable CORS for all routes
app.use(cors());

// Proxy endpoint for AMFI data
app.get('/api/amfi-data', (req, res) => {
  try {
    console.log('🚀 Fetching AMFI data...');
    
    const options = {
      hostname: 'www.amfiindia.com',
      path: '/spages/NAVAll.txt',
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    };

    const request = https.request(options, (response) => {
      let data = '';
      
      response.on('data', (chunk) => {
        data += chunk;
      });
      
      response.on('end', () => {
        console.log(`✅ AMFI data fetched successfully! Size: ${data.length} characters`);
        res.setHeader('Content-Type', 'text/plain');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.send(data);
      });
    });

    request.on('error', (error) => {
      console.error('❌ Error fetching AMFI data:', error);
      res.status(500).json({ error: 'Failed to fetch AMFI data' });
    });

    request.end();
    
  } catch (error) {
    console.error('❌ Error in proxy:', error);
    res.status(500).json({ error: 'Proxy error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'WealthyLeaf CORS Proxy is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 WealthyLeaf CORS Proxy running on http://localhost:${PORT}`);
  console.log(`📡 AMFI data available at: http://localhost:${PORT}/api/amfi-data`);
});

module.exports = app;