import db from "../models/index.js";
const Tipo = db.tipos;
const Pokemon = db.pokemons;
const Op = db.Sequelize.Op;

// GET /api/tipos - Buscar todos os tipos
export const findAll = async (req, res) => {
    try {
        const nome = req.query.nome;
        const condition = nome ? { nome: { [Op.like]: `%${nome}%` } } : null;

        const data = await Tipo.findAll({ where: condition });
        res.send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Erro ao buscar tipos."
        });
    }
};

// GET /api/tipos/:id - Buscar tipo por ID
export const findOne = async (req, res) => {
    try {
        const id = req.params.id;

        const data = await Tipo.findByPk(id, {
            include: [{
                model: Pokemon,
                as: 'pokemons',
                attributes: ['id', 'nome', 'nivel'],
                through: { attributes: [] }
            }]
        });

        if (data) {
            res.send(data);
        } else {
            res.status(404).send({
                message: `Tipo com id=${id} não encontrado.`
            });
        }
    } catch (err) {
        res.status(500).send({
            message: "Erro ao buscar tipo com id=" + id
        });
    }
};

// POST /api/tipos - Criar novo tipo
export const create = async (req, res) => {
    try {
        if (!req.body.nome) {
            res.status(400).send({
                message: "Nome do tipo é obrigatório!"
            });
            return;
        }

        const tipo = {
            nome: req.body.nome
        };

        const data = await Tipo.create(tipo);
        res.send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Erro ao criar tipo."
        });
    }
};

// PUT /api/tipos/:id - Atualizar tipo
export const update = async (req, res) => {
    try {
        const id = req.params.id;

        const num = await Tipo.update(req.body, {
            where: { id: id }
        });

        if (num == 1) {
            res.send({
                message: "Tipo atualizado com sucesso."
            });
        } else {
            res.send({
                message: `Não foi possível atualizar tipo com id=${id}.`
            });
        }
    } catch (err) {
        res.status(500).send({
            message: "Erro ao atualizar tipo com id=" + id
        });
    }
};

// DELETE /api/tipos/:id - Deletar tipo
export const remove = async (req, res) => {
    try {
        const id = req.params.id;

        const num = await Tipo.destroy({
            where: { id: id }
        });

        if (num == 1) {
            res.send({
                message: "Tipo deletado com sucesso!"
            });
        } else {
            res.send({
                message: `Não foi possível deletar tipo com id=${id}.`
            });
        }
    } catch (err) {
        res.status(500).send({
            message: "Erro ao deletar tipo com id=" + id
        });
    }
};

// GET /api/tipos/:tipoId/pokemons - Buscar pokémons de um tipo
export const getTipoPokemons = async (req, res) => {
    try {
        const { tipoId } = req.params;

        const tipo = await Tipo.findByPk(tipoId, {
            include: [{
                model: Pokemon,
                as: 'pokemons',
                attributes: ['id', 'nome', 'nivel', 'hp'],
                through: { attributes: [] }
            }]
        });

        if (!tipo) {
            return res.status(404).send({ message: "Tipo não encontrado." });
        }

        res.status(200).json(tipo.pokemons);

    } catch (error) {
        res.status(500).send({
            message: "Erro ao buscar pokémons do tipo.",
            error: error.message
        });
    }
};