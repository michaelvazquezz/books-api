// axios_client.js
const axios = require('axios');

const BASE = "http://localhost:5000";

// Tarea 10: Obtener todos los libros - Usando función de devolución de llamada asíncrona (async/await internamente, pero con callback)
function getAllBooksCallback(callback) {
  (async () => {
    try {
      const resp = await axios.get(`${BASE}/`);
      callback(null, resp.data);
    } catch (err) {
      callback(err);
    }
  })();
}

// Tarea 11: Buscar por ISBN - Usando Promises
function getBookByIsbn(isbn) {
  return axios.get(`${BASE}/isbn/${encodeURIComponent(isbn)}`)
    .then(resp => resp.data)
    .catch(err => { throw err; });
}

// Tarea 12: Búsqueda por autor - Usando Promises
function getBooksByAuthor(author) {
  return axios.get(`${BASE}/author/${encodeURIComponent(author)}`)
    .then(resp => resp.data)
    .catch(err => { throw err; });
}

// Tarea 13: Búsqueda por título - Usando Promises
function getBooksByTitle(title) {
  return axios.get(`${BASE}/title/${encodeURIComponent(title)}`)
    .then(resp => resp.data)
    .catch(err => { throw err; });
}

// Ejemplos de uso (descomenta para ejecutar)
if (require.main === module) {
  // 10
  getAllBooksCallback((err, data) => {
    if (err) console.error("Error al obtener libros:", err.message);
    else console.log("Todos los libros:", JSON.stringify(data, null, 2));
  });

  // 11
  getBookByIsbn("9780143127550").then(d => console.log("ISBN:", d)).catch(e => console.error(e.message));

  // 12
  getBooksByAuthor("Yuval Noah Harari").then(d => console.log("Autor:", d)).catch(e => console.error(e.message));

  // 13
  getBooksByTitle("Sapiens").then(d => console.log("Título:", d)).catch(e => console.error(e.message));
}

module.exports = {
  getAllBooksCallback,
  getBookByIsbn,
  getBooksByAuthor,
  getBooksByTitle
};
