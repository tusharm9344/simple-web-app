const express = require('express');
const app = express();
 
// Get port from environment variable or use 3000
const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';
const APP_NAME = process.env.APP_NAME || 'My Simple App';
 
// Middleware to parse JSON
app.use(express.json());
 
// Health check endpoint (important for Docker!)
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: ENV
  });
});
 
// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: `Welcome to ${APP_NAME}!`,
    version: '1.0.0',
    environment: ENV,
    endpoints: {
      health: '/health',
      info: '/info',
      greet: '/greet/:name'
    }
  });
});
 
// Info endpoint
app.get('/info', (req, res) => {
  res.json({
    appName: APP_NAME,
    nodeVersion: process.version,
    environment: ENV,
    port: PORT,
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});
 
// Dynamic greeting endpoint
app.get('/greet/:name', (req, res) => {
  const { name } = req.params;
  res.json({
    message: `Hello, ${name}! Welcome to ${APP_NAME}`,
    environment: ENV,
    timestamp: new Date().toISOString()
  });
});
 
// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.path,
    availableEndpoints: ['/', '/health', '/info', '/greet/:name']
  });
});
 
// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log('=================================');
  console.log(`🚀 ${APP_NAME} is running!`);
  console.log(`📍 Environment: ${ENV}`);
  console.log(`🌐 Port: ${PORT}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log('=================================');
});
