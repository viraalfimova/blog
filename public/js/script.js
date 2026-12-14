
// Видалення поста
// Знаходимо всі кнопки "Видалити" і кожній кажемо, що робити при натисканні
let deleteButtons = document.querySelectorAll(".js-delete");

deleteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!confirm("Точно видалити цей пост?")) {
      return; // натиснули "Скасувати" — нічого не робимо
    }

    let id = button.dataset.id; // беремо id з атрибута data-id

    // сервер запит DELETE на адресу /posts/<id>
    fetch(`/posts/${id}`, { method: "DELETE" })
      .then((response) => {
        if (response.ok) {
          button.closest(".post-card").remove(); // прибираєм картку зі сторінки
        } else {
          alert("Не вдалося видалити пост. Спробуй ще раз.");
        }
      })
      .catch(() => alert("Немає зв'язку з сервером."));
  });
});

// перевірка форми перед відправкою 
let postForm = document.querySelector(".js-post-form");

if (postForm) {
  postForm.addEventListener("submit", (event) => {
    let title = document.getElementById("title").value.trim();
    let description = document.getElementById("description").value.trim();
    let author = document.getElementById("author").value.trim();

    if (title === "") {
      alert("Заповніть поле «Назва»!");
      event.preventDefault(); // зупиняємо відправку форми
    } else if (description === "") {
      alert("Заповніть поле «Текст поста»!");
      event.preventDefault();
    } else if (author === "") {
      alert("Заповніть поле «Автор»!");
      event.preventDefault();
    }
  });
}
