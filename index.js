 
const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;
const app = express();

app.use(express.json());

// session para rutas /customer
app.use("/customer", session({
  secret: "fingerprint_customer",
  resave: true,
  saveUninitialized: true
}));

// middleware de autenticación para rutas /customer/auth/*
app.use("/customer/auth/*", function auth(req, res, next) {
  try {
    if (!req.session || !req.session.authorization) {
      return res.status(401).json({ message: "No hay sesión activa. Por favor, inicia sesión" });
    }
    const token = req.session.authorization.accessToken;
    if (!token) return res.status(401).json({ message: "No autenticado (token faltante)" });

    // verificar token
    jwt.verify(token, "fingerprint_customer_jwt_secret", (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: "Token inválido o expirado" });
      }
      // dejar info útil en req.user / continuar
      req.user = { username: decoded.username };
      next();
    });
  } catch (err) {
    return res.status(500).json({ message: "Error en el middleware de autenticación" });
  }
});

const PORT = 5000;
app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
