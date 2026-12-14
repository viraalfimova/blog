// що робити, коли прийшов запит 
// Контролер бере дані з моделі (бази) і передає їх у шаблон (view)

let Post = require("../models/postModel");

// Якщо щось пішло не так — пишемо помилку в термінал і показуємо сторінку помилки
let handleError = (res, error) => {
  console.log(error);
  res.status(500).render("error", {
    title: "Помилка",
    message: "Щось пішло не так. Перевір, чи підключена база даних, і спробуй ще раз.",
  });
};

// Головна сторінка
let getHome = (req, res) => {
  res.render("index", { title: "Головна" });
};

// Сторінка зі списком усіх постів
let getPosts = (req, res) => {
  Post.find()
    .sort({ createdAt: -1 }) // спочатку найновіші
    .then((posts) => res.render("posts", { title: "Пости", posts }))
    .catch((error) => handleError(res, error));
};

// Сторінка з формою "Додати пост"
let getAddPost = (req, res) => {
  res.render("add-post", { title: "Додати пост" });
};

// Форму "Додати пост" надіслали: зберігаємо новий пост у базу
let addPost = (req, res) => {
  let { title, description, author } = req.body; // дані з полів форми
  let post = new Post({ title, description, author });

  post
    .save()
    .then(() => res.redirect("/posts")) // після збереження переходимо до списку постів
    .catch((error) => handleError(res, error));
};

// Сторінка з формою "Редагувати пост"
let getEditPost = (req, res) => {
  Post.findById(req.params.id) // req.params.id — це id поста з адреси /edit/<id>
    .then((post) => {
      if (!post) {
        return res
          .status(404)
          .render("error", { title: "Не знайдено", message: "Такого поста немає." });
      }
      res.render("edit-post", { title: "Редагувати пост", post });
    })
    .catch((error) => handleError(res, error));
};

// Форму "Редагувати пост" надіслали: оновлюємо пост у базі
let editPost = (req, res) => {
  let { title, description, author } = req.body;

  Post.findByIdAndUpdate(
    req.params.id,
    { title, description, author },
    { runValidators: true } // перевіряємо обов'язкові поля і при редагуванні
  )
    .then(() => res.redirect("/posts"))
    .catch((error) => handleError(res, error));
};

// Видаляємо пост (цей запит надсилає JavaScript з файлу public/js/script.js)
let deletePost = (req, res) => {
  Post.findByIdAndDelete(req.params.id)
    .then(() => res.sendStatus(200)) // 200 означає "все добре"
    .catch((error) => {
      console.log(error);
      res.sendStatus(500); // 500 означає "помилка на сервері"
    });
};

module.exports = {
  getHome,
  getPosts,
  getAddPost,
  addPost,
  getEditPost,
  editPost,
  deletePost,
};
