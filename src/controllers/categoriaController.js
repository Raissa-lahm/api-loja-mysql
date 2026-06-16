const db = require('../config/database');

exports.listar = async (req, res) => {

    const [categorias] = await db.execute(
        'SELECT * FROM categorias'
    );

    res.json(categorias);
};

exports.buscarPorId = async (req, res) => {

    const [categorias] = await db.execute(
        'SELECT * FROM categorias WHERE id_categoria = ?',
        [req.params.id]
    );

    if (categorias.length === 0) {
        return res.status(404).json({
            message: 'Categoria não encontrada'
        });
    }

    res.json(categorias[0]);
};

exports.criar = async (req, res) => {

    const { nome } = req.body;

    await db.execute(
        'INSERT INTO categorias(nome) VALUES(?)',
        [nome]
    );

    res.status(201).json({
        message: 'Categoria criada com sucesso'
    });
};

exports.atualizar = async (req, res) => {

    const { nome } = req.body;

    await db.execute(
        'UPDATE categorias SET nome = ? WHERE id_categoria = ?',
        [nome, req.params.id]
    );

    res.json({
        message: 'Categoria atualizada com sucesso'
    });
};

exports.excluir = async (req, res) => {

    await db.execute(
        'DELETE FROM categorias WHERE id_categoria = ?',
        [req.params.id]
    );

    res.json({
        message: 'Categoria removida com sucesso'
    });
};