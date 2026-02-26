# 🎬 Movie API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

A simple, robust RESTful API for managing a movie collection. Built with a modern tech stack to handle CRUD operations efficiently.

---

## 🌟 Features

- **Full CRUD**: Create, Read, Update, and Delete movies.
- **Data Validation**: Structured schema using Mongoose.
- **Environment Safety**: Secure configuration using `dotenv`.
- **Dev-Friendly**: Auto-reloading server with `nodemon`.

---

## 🛠 Tech Stack

| Technology   | Purpose                         |
| :----------- | :------------------------------ |
| **Node.js**  | JavaScript Runtime              |
| **Express**  | Web Framework                   |
| **MongoDB**  | NoSQL Database                  |
| **Mongoose** | MongoDB Object Modeling         |
| **Dotenv**   | Environment Variable Management |

---

## 🛣 API Endpoints

| Method   | Endpoint          | Description                |
| :------- | :---------------- | :------------------------- |
| `GET`    | `/api/movies`     | Get all movies             |
| `GET`    | `/api/movies/:id` | Get a specific movie by ID |
| `POST`   | `/api/movies`     | Add a new movie            |
| `PUT`    | `/api/movies/:id` | Update movie details       |
| `DELETE` | `/api/movies/:id` | Remove a movie             |

---

## 🚀 Installation & Setup

### 1️⃣ Clone the repository

````bash
git clone [https://github.com/your-username/movie-api.git](https://github.com/your-username/movie-api.git)
cd movie-api

### 2️⃣ Install dependencies

```bash
npm install

### 3️⃣ Create a `.env` file

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

### 4️⃣ Run the server

For development (with nodemon):

```bash
npm run dev

For production:

```bash
npm start

The server will run at
http://localhost:5000

This finishes the Installation instructions so anyone can **clone → install → configure → run** your Movie API successfully.
````
