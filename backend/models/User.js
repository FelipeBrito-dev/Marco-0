const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true
        },
        usuario: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },
        senha: {
            type: String,
            required: true
        },
        perfil: {
            type: String,
            enum: ['admin', 'usuario'],
            default: 'usuario'
        },
        ativo: {
            type: Boolean,
            default: true
        },
        ultimoLogin: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('User', UserSchema);