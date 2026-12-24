const bcrypt = require('bcryptjs');
const db = require('../db');

const SALT_ROUNDS = 10;

const User = {
  async create({ email, password, role = 'user' }) {
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const [id] = await db('users').insert({
      email: email.toLowerCase().trim(),
      password_hash: passwordHash,
      role
    });
    return this.findById(id);
  },

  async findById(id) {
    return db('users')
      .select('id', 'email', 'role', 'created_at', 'updated_at')
      .where('id', id)
      .first();
  },

  async findByEmail(email) {
    return db('users').where('email', email.toLowerCase().trim()).first();
  },

  async verifyPassword(user, password) {
    if (!user || !user.password_hash) return false;
    return bcrypt.compare(password, user.password_hash);
  },

  async update(id, patch) {
    const updateData = { ...patch, updated_at: new Date().toISOString() };

    if (patch.password) {
      updateData.password_hash = await bcrypt.hash(patch.password, SALT_ROUNDS);
      delete updateData.password;
    }

    await db('users').where('id', id).update(updateData);
    return this.findById(id);
  }
};

module.exports = User;