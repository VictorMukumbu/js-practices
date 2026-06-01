const book = {
  title: "Atomic Habits",
  author: "James Clear",
  pages: 320,
  available: true
};
const bookJson =JSON.stringify(book)
console.log(bookJson)
const identedJson = JSON.stringify(book, null, 2)
console.log(identedJson)