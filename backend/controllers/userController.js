const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.register = async (req, res) => {
    try {
        const { nome, usuario, email, senha } = req.body;

        if (!nome || !usuario || !email || !senha) {
            return res.status(400).json({
                success: false,
                message: 'Nome, usuário, email e senha são obrigatórios'
            });
        }

        const usuarioExistente = await User.findOne({
            $or: [{ usuario }, { email }]
        });

        if (usuarioExistente) {
            return res.status(400).json({
                success: false,
                message: 'Usuário ou email já cadastrado'
            });
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        const novoUsuario = new User({
            nome,
            usuario,
            email,
            senha: senhaHash
        });

        await novoUsuario.save();

        return res.status(201).json({
            success: true,
            message: 'Usuário cadastrado com sucesso',
            user: {
                id: novoUsuario._id,
                nome: novoUsuario.nome,
                usuario: novoUsuario.usuario,
                email: novoUsuario.email
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Erro ao cadastrar usuário',
            error: error.message
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { usuario, senha } = req.body;

        if (!usuario || !senha) {
            return res.status(400).json({
                success: false,
                message: 'Usuário e senha são obrigatórios'
            });
        }

        const user = await User.findOne({ usuario });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        const senhaValida = await bcrypt.compare(senha, user.senha);

        if (!senhaValida) {
            return res.status(401).json({
                success: false,
                message: 'Senha inválida'
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                usuario: user.usuario,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        return res.json({
            success: true,
            message: 'Login realizado com sucesso',
            token,
            user: {
                id: user._id,
                nome: user.nome,
                usuario: user.usuario,
                email: user.email
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Erro ao realizar login',
            error: error.message
        });
    }

};

exports.me = async (req, res) => {
    try {
        return res.json({
            success: true,
            message: 'Usuário autenticado',
            user: req.user
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Erro ao validar usuário'
        });
    }
};