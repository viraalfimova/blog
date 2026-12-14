// підключаєм модулі
let express = require("express"); // сервер
let path = require("path"); // шляхи до папок
let mongoose = require("mongoose"); // робота з базою даних MongoDB
let postRoutes = require("./routes/postRoutes"); //  маршрути

// читаємо секретне посилання на базу з файлу .env
// (на хостингу файлу .env немає, там посилання задається в налаштуваннях)
try {
  process.loadEnvFile();
} catch (error) {
  console.log("Файл .env не знайдено");
}

let app = express();
let PORT = process.env.PORT || 3000;
let db = process.env.MONGO_URI;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false })); // щоб читати дані з форм (req.body)
app.use(express.static(path.join(__dirname, "public"))); // роздаємо css і js з папки public

// підключаєм маршрути блогу
app.use(postRoutes);

// якщо адреса не підійшла жодному маршруту — сторінка 404
app.use((req, res) => {
  res.status(404).render("error", {
    title: "Сторінку не знайдено",
    message: "Такої сторінки немає. Можливо, в адресі помилка.",
  });
});

// підключаємося до бази даних
if (db) {
  mongoose
    .connect(db)
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.log("Помилка підключення до MongoDB:", error.message));
} else {
  // Без посилання на базу сайт відкриється, але пости не збережуться
  mongoose.set("bufferCommands", false);
  console.log("Немає MONGO_URI: створи файл .env і встав туди посилання на базу");
}

// запускаємо сервер ура
app.listen(PORT, () => {
  console.log(`Server has been started on PORT ${PORT}...`);
});
