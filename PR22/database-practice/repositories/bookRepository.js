const db = require('../db');

const BookRepository = {
  async list({ page = 1, limit = 10, authorId, categoryId, year } = {}) {
    const query = db('books')
      .leftJoin('authors', 'books.author_id', 'authors.id')
      .leftJoin('categories', 'books.category_id', 'categories.id')
      .select(
        'books.*',
        'authors.name as author_name',
        'categories.name as category_name'
      );

    if (authorId) query.where('books.author_id', authorId);
    if (categoryId) query.where('books.category_id', categoryId);
    if (year) query.where('books.year', year);

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.min(100, Math.max(1, Number(limit) || 10));

    const [{ count }] = await query.clone().clearSelect().count('* as count');
    const data = await query
      .limit(perPage)
      .offset((currentPage - 1) * perPage)
      .orderBy('books.id', 'asc');

    return {
      total: Number(count),
      page: currentPage,
      perPage,
      pages: Math.ceil(Number(count) / perPage),
      data
    };
  },

  async findById(id) {
    return db('books')
      .leftJoin('authors', 'books.author_id', 'authors.id')
      .leftJoin('categories', 'books.category_id', 'categories.id')
      .select(
        'books.*',
        'authors.name as author_name',
        'categories.name as category_name'
      )
      .where('books.id', id)
      .first();
  },

  async create(payload) {
    const [id] = await db('books').insert(payload);
    return this.findById(id);
  },

  async update(id, payload) {
    await db('books').where('id', id).update({
      ...payload,
      updated_at: db.fn.now()
    });
    return this.findById(id);
  },

  async remove(id) {
    const book = await this.findById(id);
    if (!book) return null;
    await db('books').where('id', id).del();
    return book;
  }
};

module.exports = BookRepository;