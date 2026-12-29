const env = require('./config/env');
const prisma = require('./config/prisma');
const app = require('./app');

const start = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('PostgreSQL connected successfully');
  } catch (error) {
    console.error(
      `Cannot connect to database "${env.DB_NAME}" at ${env.DB_HOST}:${env.DB_PORT}:`,
      error.message
    );
    process.exit(1);
  }

  const server = app.listen(env.PORT, (error) => {
    if (error) {
      console.error('Failed to start server:', error.message);
      process.exit(1);
    }
    console.log(`Server is running on port ${env.PORT}`);
  });

  const shutdown = () => {
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};

start();
