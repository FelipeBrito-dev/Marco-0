require('dotenv').config();

const app = require('./core/server');
const connectDB = require('./core/database');

connectDB();

const PORT = process.env.PORT || 92;

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});