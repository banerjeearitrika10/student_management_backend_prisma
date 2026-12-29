const env = require('./env');

const user = encodeURIComponent(env.DB_USER);
const password = encodeURIComponent(env.DB_PASSWORD);
const name = encodeURIComponent(env.DB_NAME);

exports.databaseUrl = `postgresql://${user}:${password}@${env.DB_HOST}:${env.DB_PORT}/${name}`;
