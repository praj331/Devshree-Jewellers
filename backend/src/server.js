import app from './app.js';
import { config } from './config/env.js';

const server = app.listen(config.port, () => {
  console.log(`[Devshree API] Server running in ${config.nodeEnv} mode on port ${config.port}`);
  console.log(`[Devshree API] Health check endpoint: http://localhost:${config.port}/api/v1/health`);
});

// Graceful shutdown handling
const handleShutdown = (signal) => {
  console.log(`\n[Devshree API] Received ${signal}. Closing server gracefully...`);
  server.close(() => {
    console.log('[Devshree API] HTTP server closed.');
    process.exit(0);
  });

  // Force close after 5 seconds if not closed
  setTimeout(() => {
    console.error('[Devshree API] Forcefully shutting down after timeout.');
    process.exit(1);
  }, 5000);
};

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));
