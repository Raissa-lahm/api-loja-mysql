const db = require('../config/database');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {

    try {

        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                message: 'Email e senha são obrigatórios'
            });
        }

        const [usuarios] = await db.execute(
            'SELECT * FROM usuarios WHERE email = ? AND senha = ?',
            [email, senha]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                message: 'Credenciais inválidas'
            });
        }

        const usuario = usuarios[0];

        const token = jwt.sign(
            {
                id: usuario.id_usuario,
                email: usuario.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        res.json({
            token,
            id_usuario: usuario.id_usuario
        });

    } catch (erro) {

        res.status(500).json({
            message: erro.message
        });

    }

};

exports.register = async (req, res) => {

    try {

        const { nome, email, senha } = req.body;

        await db.execute(
            'INSERT INTO usuarios(nome,email,senha) VALUES(?,?,?)',
            [nome, email, senha]
        );

        res.status(201).json({
            message: 'Usuário cadastrado com sucesso'
        });

    } catch (erro) {

        res.status(500).json({
            message: erro.message
        });

    }

};