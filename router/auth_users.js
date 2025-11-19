 
const express = require('express');
const jwt = require('jsonwebtoken');
let regd_users = express.Router();

let { users, books } = require('./booksdb.js');

// helper para chequear si usuario existe
const isValid = (username) => {
  return users.some(u => u.username === username);
};

// helper para validar cred
const authenticatedUser = (username, password) => {
  return users.some(u => u.username === username && u.password === password);
};

// Tarea 6: Registrar nuevo usuario
regd_users.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Se requiere username y password" });
  }
  if (isValid(username)) {
    return res.status(409).json({ message: "El nombre de usuario ya existe" });
  }
  users.push({ username, password });
  return res.status(201).json({ message: "Usuario registrado correctamente" });
});

// Tarea 7: Login (generar JWT y guardarlo en session desde index.js)
regd_users.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Se requiere username y password" });

  if (!authenticatedUser(username, password)) {
    return res.status(401).json({ message: "Credenciales inválidas" });
  }

  const token = jwt.sign({ username: username }, "fingerprint_customer_jwt_secret", { expiresIn: "1h" });

  // guardamos token y username en la sesión (index.js middleware debe permitir req.session)
  req.session.authorization = { accessToken: token, username };
  req.session.username = username;

  return res.status(200).json({ message: "Login exitoso", token });
});

// Tarea 8: Añadir / Modificar reseña
// Endpoint protegido: /customer/auth/review/:isbn   (middleware en index.js valida token)
regd_users.put("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review;
  const username = req.session && req.session.username;

  if (!username) return res.status(401).json({ message: "No autenticado" });
  if (!books[isbn]) return res.status(404).json({ message: "ISBN no encontrado" });
  if (!review) return res.status(400).json({ message: "Se requiere la reseña como query param '?review=texto'" });

  // añade o modifica la reseña bajo books[isbn].reviews[username]
  books[isbn].reviews = books[isbn].reviews || {};
  const action = books[isbn].reviews[username] ? "modificada" : "añadida";
  books[isbn].reviews[username] = review;

  return res.status(200).json({ message: `Reseña ${action} por ${username}`, reviews: books[isbn].reviews });
});

// Tarea 9: Eliminar reseña de ese usuario
regd_users.delete("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const username = req.session && req.session.username;

  if (!username) return res.status(401).json({ message: "No autenticado" });
  if (!books[isbn]) return res.status(404).json({ message: "ISBN no encontrado" });

  books[isbn].reviews = books[isbn].reviews || {};
  if (books[isbn].reviews[username]) {
    delete books[isbn].reviews[username];
    return res.status(200).json({ message: "Reseña eliminada", reviews: books[isbn].reviews });
  } else {
    return res.status(404).json({ message: "No existe una reseña tuya para este ISBN" });
  }
});

module.exports.authenticated = regd_users;
