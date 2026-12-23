const db = require('../db');

const AuthorRepository = {
  async list({ page = 1, limit = 20 } = {}) {
    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.min(100, Math.max(1, Number(limit) || 20));

    const [{ count }] = await db('authors').count('* as count');
    const data = await db('authors')
      .limit(perPage)
      .offset((currentPage - 1) * perPage)
      .orderBy('id', 'asc');

    return {
      total: Number(count),
      page: currentPage,
      perPage,
      pages: Math.ceil(Number(count) / perPage),
      data
    };
  },

  async findById(id) {
    return db('authors').where('id', id).first();
  },

  async findWithBooks(id) {
    const author = await this.findById(id);
    if (!author) return null;

    const books = await db('books')
      .leftJoin('categories', 'books.category_id', 'categories.id')
      .select('books.*', 'categories.name as category_name')
      .where('books.author_id', id)
      .orderBy('books.id', 'asc');

    return { ...author, books };
  },

  async create(payload) {
    const [id] = await db('authors').insert(payload);
    return this.findById(id);
  }
};

module.exports = AuthorRepository;