const { defineConfig } = require('prisma/config');
const { databaseUrl } = require('./src/config/database');

module.exports = defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: databaseUrl },
});
