const knex = require('knex');
const path = require('path');

const db = knex({
  client: 'sqlite3',
  connection: {
    filename: path.join(__dirname, 'database.db')
  },
  useNullAsDefault: true
});

// Включаем внешние ключи для SQLite
db.raw('PRAGMA foreign_keys = ON').catch(() => {});

module.exports = db;