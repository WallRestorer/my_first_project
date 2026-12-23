# Database Practice API

REST API для библиотеки на Express + SQLite (Knex).

## Структура базы данных

### Таблица `authors`
| Поле | Тип | Описание |
|------|-----|----------|
| id | integer PK | Идентификатор автора |
| name | string | Имя автора |
| bio | text | Биография |
| created_at | timestamp | Дата создания |

### Таблица `categories`
| Поле | Тип | Описание |
|------|-----|----------|
| id | integer PK | Идентификатор категории |
| name | string unique | Название категории |
| description | text | Описание |

### Таблица `books`
| Поле | Тип | Описание |
|------|-----|----------|
| id | integer PK | Идентификатор книги |
| title | string | Название |
| author_id | FK → authors.id | Автор |
| category_id | FK → categories.id | Категория |
| isbn | string unique | ISBN |
| year | integer | Год издания |
| created_at | timestamp | Дата создания |
| updated_at | timestamp | Дата обновления |

## Запуск

```bash
npm install
npx knex migrate:latest
npx knex seed:run
node app.js