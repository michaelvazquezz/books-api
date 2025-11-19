// router/booksdb.js
let books = {
  "9780143127550": {
    "isbn": "9780143127550",
    "title": "Sapiens",
    "author": "Yuval Noah Harari",
    "reviews": {
      "alice": "Excelente visión de la historia humana."
    }
  },
  "9780307389732": {
    "isbn": "9780307389732",
    "title": "The Road",
    "author": "Cormac McCarthy",
    "reviews": {}
  },
  "9780062316110": {
    "isbn": "9780062316110",
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "reviews": {}
  }
};

// usuarios registrados (array simple)
let users = [
  // ejemplo: {username: "alice", password:"pass123"}
];

module.exports = {
  books,
  users
};
