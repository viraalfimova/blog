// МАРШРУТИ: яка адреса яку функцію контролера запускає 

let express = require("express");
let router = express.Router();

let {
  getHome,
  getPosts,
  getAddPost,
  addPost,
  getEditPost,
  editPost,
  deletePost,
} = require("../controllers/postController");

router.get("/", getHome); // головна
router.get("/posts", getPosts); // список постів
router.get("/add-post", getAddPost); // форма додавання
router.post("/add-post", addPost); // збереження нового поста
router.get("/edit/:id", getEditPost); // форма редагування
router.post("/edit/:id", editPost); // збереження змін
router.delete("/posts/:id", deletePost); // видалення

module.exports = router;
