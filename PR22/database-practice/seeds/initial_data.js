/**
 * Наполнение базы тестовыми данными.
 */
exports.seed = async function (knex) {
  await knex('books').del();
  await knex('categories').del();
  await knex('authors').del();

  const authors = await knex('authors').insert([
    { name: 'Иван Иванов', bio: 'Автор книг по программированию' },
    { name: 'Михаил Булгаков', bio: 'Русский писатель' },
    { name: 'Джоан Роулинг', bio: 'Британская писательница' }
  ], ['id']);

  const categories = await knex('categories').insert([
    { name: 'Программирование', description: 'Книги о коде' },
    { name: 'Роман', description: 'Художественная литература' },
    { name: 'Фэнтези', description: 'Магические миры' }
  ], ['id']);

  await knex('books').insert([
    {
      title: 'JavaScript для начинающих',
      author_id: authors[0].id,
      category_id: categories[0].id,
      isbn: '123-456-789',
      year: 2023
    },
    {
      title: 'Мастер и Маргарита',
      author_id: authors[1].id,
      category_id: categories[1].id,
      isbn: '978-5-04-116656-0',
      year: 1967
    },
    {
      title: 'Гарри Поттер и философский камень',
      author_id: authors[2].id,
      category_id: categories[2].id,
      isbn: '978-5-389-07435-4',
      year: 1997
    }
  ]);
};