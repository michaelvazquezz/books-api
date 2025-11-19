 
const express = require('express');
const axios = require('axios'); // para tareas 10-13 si quieres usarlas desde cliente
let public_users = express.Router();
let { books } = require('./booksdb.js');

// Tarea 1: Obtener la lista de libros disponibles
public_users.get('/', function (req, res) {
  // Mostrar el objeto completo como JSON
  return res.status(200).json(books);
});

// Tarea 2: Obtener libro por ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).json(books[isbn]);
  } else {
    return res.status(404).json({ message: "ISBN no encontrado" });
  }
});

// Tarea 3: Obtener libros por autor
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author.toLowerCase();
  const results = Object.values(books).filter(b => b.author.toLowerCase() === author);
  if (results.length > 0) return res.status(200).json(results);
  else return res.status(404).json({ message: "No se encontraron libros para ese autor" });
});

// Tarea 4: Obtener libros por título
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title.toLowerCase();
  const results = Object.values(books).filter(b => b.title.toLowerCase() === title);
  if (results.length > 0) return res.status(200).json(results);
  else return res.status(404).json({ message: "No se encontraron libros para ese título" });
});

// Tarea 5: Obtener reseñas por ISBN
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).json(books[isbn].reviews || {});
  } else {
    return res.status(404).json({ message: "ISBN no encontrado" });
  }
});

module.exports.general = public_users;
