const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Token não fornecido.'
        });
    }

    const token = authHeader.split(' ')[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const userId = req.headers['x-user-id'];

        if (!userId) {
            return res.status(403).json({
                message: 'ID do usuário não informado.'
            });
        }

        if (Number(userId) !== decoded.id) {
            return res.status(403).json({
                message: 'ID do usuário inválido.'
            });
        }

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            message: 'Token inválido ou expirado.'
        });

    }

};

module.exports = protect;