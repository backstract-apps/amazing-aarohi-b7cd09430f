require('reflect-metadata');
const dotenv = require('dotenv');
// Load environment variables first
dotenv.config();
// Initialize telemetry before importing other modules
const { setupTelemetryAndLogging } = require('./config/telemetry');
setupTelemetryAndLogging();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const { initializeDatabase } = require('./database/database');
const router = require('./routes/routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { prometheusMiddleware, metricsHandler } = require('./middleware/metrics');
const { logger } = require('./config/logger');
const { swaggerSpec } = require('./config/swagger');
const app = express();
const port = process.env.PORT || 7070;
const apiPrefix = process.env.API_PREFIX || '/ap-southeast-2-backstractelb-79221e-coll-a221abc3f2754c9a823e3c80e244dcff/api';

// Middleware
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['*'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Prometheus metrics middleware
app.use(prometheusMiddleware);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Metrics endpoint
app.get('/metrics', metricsHandler);

// API routes
app.use(apiPrefix, router);

// Swagger UI setup
const swaggerOptions = {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Mayson Generated APIs - amazing-aarohi-b7cd09430f',
  swaggerOptions: {
    persistAuthorization: true,
  },
};

app.use('/ap-southeast-2-backstractelb-79221e-coll-a221abc3f2754c9a823e3c80e244dcff/docs', 
  swaggerUi.serve, 
  swaggerUi.setup(swaggerSpec, swaggerOptions)
);

// OpenAPI JSON endpoint
app.get('/ap-southeast-2-backstractelb-79221e-coll-a221abc3f2754c9a823e3c80e244dcff/openapi.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    // Initialize database
    await initializeDatabase();
    
    // Start HTTP server
    app.listen(port, () => {
      logger.info(`🚀 Server running on http://127.0.0.1:${port}`, {
        port,
        apiPrefix,
        environment: process.env.NODE_ENV || 'development',
      });
      logger.info(`📚 API Documentation: http://127.0.0.1:${port}/ap-southeast-2-backstractelb-79221e-coll-a221abc3f2754c9a823e3c80e244dcff/docs`);
      logger.info(`📊 Metrics: http://127.0.0.1:${port}/metrics`);
    });
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', () => {
  logger.info('🛑 Received SIGINT, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  logger.info('🛑 Received SIGTERM, shutting down gracefully...');
  process.exit(0);
});

// Start the server
if (require.main === module) {
  startServer().catch((error) => {
    logger.error('❌ Failed to start application:', error);
    process.exit(1);
  });
}

module.exports = { app };