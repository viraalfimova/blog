// як виглядає один пост у базі даних

let mongoose = require("mongoose");
let Schema = mongoose.Schema;

// Схема - анкета поста: які поля в нього є і якого вони типу
let postSchema = new Schema(
  {
    title: {
      type: String, // текст
      required: true, // обов'язкове поле
      trim: true, // прибирає зайві пробіли на початку й у кінці
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
  },
  // timestamps: true — база сама додасть дату створення (createdAt) і зміни (updatedAt)
  { timestamps: true }
);

// Модель — інструмент для роботи з постами: створити, знайти, змінити, видалити
let postModel = mongoose.model("postModel", postSchema);

module.exports = postModel;
