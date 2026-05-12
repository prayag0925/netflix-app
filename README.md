# 🎬 Netflix Clone App

A full-stack **Netflix-inspired movie management web application** built with **Node.js**, **Express**, **MongoDB**, and **EJS** templating. Browse trending movies, add new titles, edit details, and manage your entire movie collection — all with a sleek Netflix-style UI!

---

## 🚀 Live Demo

> Run locally at: **http://localhost:9000**

---

## 📸 Screenshots

| 🏠 Home Page (Trending) 
|:-:|:-:|
| ![Home Page]<img width="1920" height="973" alt="Screenshot 2026-05-12 173128" src="https://github.com/user-attachments/assets/5620aa2a-4b0a-46ee-895a-083ce2c2bcb9" />
 

| ➕ Add Movie | 📋 All Movies |
|:-:|:-:|
| ![Add Movie]<img width="1920" height="972" alt="Screenshot 2026-05-12 173141" src="https://github.com/user-attachments/assets/32f3ae7c-ee0e-41b2-9e35-d265a6ebce63" />
 | ![View Movies] <img width="1920" height="972" alt="Screenshot 2026-05-12 173156" src="https://github.com/user-attachments/assets/88f15668-ea10-4114-ac50-afff4d7ab17b" />
 |

| ✏️ Edit Movie |
|:-:|
| ![Edit Movie] <img width="1920" height="974" alt="Screenshot 2026-05-12 174350" src="https://github.com/user-attachments/assets/f7b73c06-6999-4e96-8f61-6b746659fbd4" />
 |
 mongodb screen shot : <img width="1920" height="1020" alt="Screenshot 2026-05-12 182149" src="https://github.com/user-attachments/assets/b3b5895c-a589-4e11-8d7b-9b63256150d5" />
 2 <img width="1920" height="1020" alt="Screenshot 2026-05-12 182212" src="https://github.com/user-attachments/assets/42897485-63e3-4024-87c8-b56dc62eab4a" />

 3 <img width="1920" height="1020" alt="Screenshot 2026-05-12 182223" src="https://github.com/user-attachments/assets/5aba9d87-b8d6-43cd-bc88-59ccb5550e6b" />

---

## ✨ Features

- 🎞️ **Trending Movies Homepage** — Netflix-style hero section with movie cards
- ➕ **Add Movie** — Upload thumbnail & banner images with full movie details
- 📋 **View All Movies** — Table view with poster, genre, year & description
- 🎬 **Movie Detail Page** — Individual movie page with banner & info
- ✏️ **Edit Movie** — Update any movie's details or images
- 🗑️ **Delete Movie** — Remove movies with a confirmation prompt
- 📁 **Image Upload** — Multer-powered file uploads stored in `/uploads`
- 🗄️ **MongoDB Integration** — Persistent data storage with Mongoose

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| 🖥️ Runtime | Node.js |
| 🌐 Framework | Express.js v5 |
| 🗄️ Database | MongoDB + Mongoose |
| 🎨 Templating | EJS (Embedded JavaScript) |
| 📁 File Upload | Multer |
| 🔄 Dev Server | Nodemon |

---

## 📁 Project Structure

```
Netflix-App/
├── 📄 app.js                    # Main entry point
├── ⚙️ config/
│   └── db.js                   # MongoDB connection
├── 🎮 controllers/
│   └── movieControllers.js     # Route handler logic (CRUD)
├── 🗺️ routes/
│   └── movieRoutes.js          # All app routes + Multer setup
├── 🗃️ models/
│   └── movieModel.js           # Mongoose Movie schema
├── 🎨 views/
│   ├── header.ejs              # Shared header/navbar
│   ├── footer.ejs              # Shared footer
│   ├── index.ejs               # Home page (trending)
│   ├── movie.ejs               # Single movie detail
│   ├── addMovie.ejs            # Add new movie form
│   ├── editMovie.ejs           # Edit movie form
│   └── viewMovie.ejs           # All movies table
├── 🖼️ public/                  # Static assets (CSS, JS)
├── 📂 uploads/                 # Uploaded images (auto-created)
└── 📦 package.json
```

---

## ⚙️ Installation & Setup

### 📋 Prerequisites

Make sure you have these installed:

- ✅ [Node.js](https://nodejs.org/) (v18+ recommended)
- ✅ [MongoDB](https://www.mongodb.com/) (running locally)
- ✅ npm

### 🔧 Steps

**1️⃣ Clone the repository**
```bash
git clone https://github.com/your-username/Netflix-App.git
cd Netflix-App
```

**2️⃣ Install dependencies**
```bash
npm install
```

**3️⃣ Start MongoDB** *(if not already running)*
```bash
mongod
```

**4️⃣ Run the app**
```bash
npm start
```

**5️⃣ Open in browser**
```
http://localhost:9000
```

---

## 🗺️ API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/` | 🏠 Home page — trending movies |
| `GET` | `/add-movie` | ➕ Add new movie form |
| `POST` | `/insert-movie` | 💾 Save new movie to DB |
| `GET` | `/view-movie` | 📋 View all movies (table) |
| `GET` | `/movie/:id` | 🎬 Single movie detail page |
| `GET` | `/edit-movie/:id` | ✏️ Edit movie form |
| `POST` | `/update-movie/:id` | 🔄 Update movie in DB |
| `GET` | `/delete-movie/:id` | 🗑️ Delete movie from DB |

---

## 🗃️ Movie Schema

```js
{
  name:        String   // 🎬 Movie title
  thumbnail:   String   // 🖼️ Card image path
  banner:      String   // 🎞️ Full banner image path
  year:        String   // 📅 Release year
  genre:       [String] // 🏷️ Array of genres
  description: String   // 📝 Movie description
  rating:      Number   // ⭐ Rating (default: 3)
}
```

---

## 🌟 How It Works

1. **Home Page** — Fetches all movies from MongoDB and displays them as Netflix-style numbered cards
2. **Add Movie** — Form submits to `/insert-movie`, Multer handles thumbnail + banner upload, saved to MongoDB
3. **Movie Detail** — Click any card to see the full banner, description, genre, year, and rating
4. **Edit/Delete** — Manage movies from the "All Movies" table view with instant feedback



## 👨‍💻 Author

Made with ❤️ and ☕ by **[prayag patel]**

> 🌟 If you liked this project, don't forget to give it a star on GitHub!

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
