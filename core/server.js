const express = require('express');
const path = require('path');

const app = express();

// 🔥 Middleware
app.use(express.json());

// 🔥 Rotas
const userRoutes = require('../backend/routes/userRoutes');
app.use('/api', userRoutes);

// 🔥 Servir frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// 🔥 Rota principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

module.exports = app;