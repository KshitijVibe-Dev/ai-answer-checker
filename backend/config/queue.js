const { Queue } = require('bullmq');
const IORedis = require('ioredis');

// Redis database se connect karna (Jahan hamari queue store hogi)
const connection = new IORedis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: null, // BullMQ ke liye ye null hona zaroori hai
});

connection.on('connect', () => {
  console.log('Redis connected successfully for Queue operations.');
});

connection.on('error', (err) => {
  console.error('Redis connection error. (Make sure Redis is installed and running):', err.message);
});

// Nayi queue banana jiska naam 'evaluation-queue' hoga
const evaluationQueue = new Queue('evaluation-queue', { connection });

module.exports = { evaluationQueue, connection };