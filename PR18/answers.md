# Ответы на вопросы

1. **Link vs NavLink.** Link — просто ссылка без перезагрузки. NavLink — то же самое, но сам знает, активен ли маршрут, и даёт стиль/класс для подсветки текущего пункта меню.

2. **Параметры из URL.** Хук `useParams()`. Для маршрута `/products/:id`: `const { id } = useParams()`. Приходит строкой.

3. **Программная навигация.** Переход из кода, а не по клику. Хук `useNavigate()`: `navigate('/contact/success')`, `navigate(-1)` — назад.

4. **Передать данные между маршрутами.** Через `state`: `navigate('/path', { state: {...} })` и читать `useLocation().state`; через параметры URL (`useParams`); через query (`useSearchParams`); через Context/Redux/localStorage.

5. **Routes.** Смотрит на текущий URL и рендерит тот `Route`, чей `path` совпал. Если ни один — рендерит `path="*"`.

6. **Защищённый маршрут.** Обернуть `Route` в компонент-проверку: если авторизован — рендерить children, иначе `<Navigate to="/login" replace />`.

7. **useNavigate vs redirect.** `useNavigate` — хук для навигации внутри компонентов. `redirect` — функция для `loader`/`action` в data-роутерах (v6.4+), возвращает редирект до рендера компонента.
