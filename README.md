# Курсова робота: Розробка клієнт-серверної комунікації за допомогою GraphQL

## Опис проекту
Цей проект демонструє клієнт-серверну комунікацію через два підходи:  
- **REST API** (Express.js)  
- **GraphQL API** (Apollo Server)  

Обидва серверні модулі працюють з єдиною базою даних PostgreSQL.  
Фронтенд реалізований через HTML/CSS/JS і дозволяє порівнювати обидва підходи в реальному часі.

---

## Структура проекту

coursework/
├─ backend/
│ ├─ graphql_api/ # GraphQL сервер
│ └─ postgres_rest/ # REST API сервер
├─ frontend/ # HTML, CSS, JS
├─ dataset/ # (не додавати у репозиторій, посилання нижче)
└─ README.md

yaml
Копіювати код

---

## Використаний датасет
- Датасет для оцінок фільмів: `ratings.csv` (~650 MB)  
- **Примітка:** через великий розмір файл не додано в репозиторій.  
- Посилання на джерело датасету: [IMDb Dataset](https://www.kaggle.com/datasets/) (приклад)  

---

## Встановлення та запуск

1. **Клонування репозиторію**
```bash
git clone https://github.com/yorleX23/coursework2025.git
cd coursework
Встановлення залежностей

bash
Копіювати код
cd backend/postgres_rest
npm install
cd ../graphql_api
npm install
Налаштування бази даних

Створіть базу PostgreSQL coursework

Імпортуйте структуру таблиць і дані (без великого датасету)

Запуск REST API

bash
Копіювати код
cd backend/postgres_rest
node index.js
Доступно: http://localhost:3000/movies та http://localhost:3000/ratings

Запуск GraphQL API

bash
Копіювати код
cd backend/graphql_api
node index.js
Доступно: http://localhost:4000/graphql

Запуск фронтенду

Відкрийте frontend/index.html у браузері

Використовуйте вкладки для порівняння REST та GraphQL

Основні можливості
REST API:

GET /movies, GET /movies/:id

GET /ratings, GET /ratings/movie/:id, GET /ratings/user/:id

POST /ratings – додавання нового рейтингу

GraphQL API:

Запити (Query) на фільми, рейтинги, топ-фільми

Мутація (Mutation) addRating(movie_id, rating)

Фронтенд:

Порівняння швидкодії REST і GraphQL

Відображення відповідей у реальному часі

Додавання рейтингу через GraphQL

Технічні деталі
Backend: Node.js, Express.js, Apollo Server, PostgreSQL

Frontend: HTML, CSS, JavaScript

DB: PostgreSQL

Додатково: CORS, Fetch API

Інструкція по використанню
Відкрийте фронтенд у браузері.

Перемикайтеся між REST і GraphQL вкладками.

Виконуйте запити на отримання фільмів та рейтингів.

Додавайте нові рейтинги через GraphQL.

Спостерігайте розмір відповіді, швидкість запиту та ефективність.

Посилання
GitHub репозиторій: https://github.com/yorleX23/coursework2025

Датасет IMDb: https://www.kaggle.com/rounakbanik/the-movies-dataset

Автор
Богдан Дзіковський