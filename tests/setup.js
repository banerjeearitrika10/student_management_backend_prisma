// Fake connection values, so unit tests can never reach the real database.
// dotenv does not override variables that are already set.
Object.assign(process.env, {
  NODE_ENV: 'test',
  DB_USER: 'unit_test',
  DB_PASSWORD: 'unit_test',
  DB_HOST: '127.0.0.1',
  DB_PORT: '1',
  DB_NAME: 'unit_test',
});
