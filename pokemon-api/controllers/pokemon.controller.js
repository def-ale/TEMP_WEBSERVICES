import db from "../models/index.js";
const Pokemon = db.pokemons;
const Tipo = db.tipos;
const Op = db.Sequelize.Op;

// GET /api/pokemons - Buscar todos os pokémons
export const findAll = async (req, res) => {
    try {
        const nome = req.query.nome;
        const condition = nome ? { nome: { [Op.like]: `%${nome}%` } } : null;

        const data = await Pokemon.findAll({ 
            where: condition,
            include: [{
                model: Tipo,
                as: 'tipos',
                attributes: ['id', 'nome'],
                through: { attributes: [] }
            }]
        });

        res.send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Erro ao buscar pokémons."
        });
    }
};

// GET /api/pokemons/:id - Buscar pokémon por ID
export const findOne = async (req, res) => {
    try {
        const id = req.params.id;

        const data = await Pokemon.findByPk(id, {
            include: [{
                model: Tipo,
                as: 'tipos',
                attributes: ['id', 'nome'],
                through: { attributes: [] }
            }]
        });

        if (data) {
            res.send(data);
        } else {
            res.status(404).send({
                message: `Pokémon com id=${id} não encontrado.`
            });
        }
    } catch (err) {
        res.status(500).send({
            message: "Erro ao buscar pokémon com id=" + id
        });
    }
};

// POST /api/pokemons - Criar novo pokémon
export const create = async (req, res) => {
    try {
        if (!req.body.nome) {
            res.status(400).send({
                message: "Nome do pokémon é obrigatório!"
            });
            return;
        }

        const pokemon = {
            nome: req.body.nome,
            nivel: req.body.nivel || 1,
            hp: req.body.hp || 100,
            ativo: req.body.ativo ?? true
        };

        const data = await Pokemon.create(pokemon);
        res.send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Erro ao criar pokémon."
        });
    }
};

// PUT /api/pokemons/:id - Atualizar pokémon
export const update = async (req, res) => {
    try {
        const id = req.params.id;

        const num = await Pokemon.update(req.body, {
            where: { id: id }
        });

        if (num == 1) {
            res.send({
                message: "Pokémon atualizado com sucesso."
            });
        } else {
            res.send({
                message: `Não foi possível atualizar pokémon com id=${id}.`
            });
        }
    } catch (err) {
        res.status(500).send({
            message: "Erro ao atualizar pokémon com id=" + id
        });
    }
};

// DELETE /api/pokemons/:id - Deletar pokémon
export const remove = async (req, res) => {
    try {
        const id = req.params.id;

        const num = await Pokemon.destroy({
            where: { id: id }
        });

        if (num == 1) {
            res.send({
                message: "Pokémon deletado com sucesso!"
            });
        } else {
            res.send({
                message: `Não foi possível deletar pokémon com id=${id}.`
            });
        }
    } catch (err) {
        res.status(500).send({
            message: "Erro ao deletar pokémon com id=" + id
        });
    }
};

// GET /api/pokemons/ativos - Buscar pokémons ativos
export const findAllAtivos = async (req, res) => {
    try {
        const data = await Pokemon.findAll({ 
            where: { ativo: true },
            include: [{
                model: Tipo,
                as: 'tipos',
                attributes: ['id', 'nome'],
                through: { attributes: [] }
            }]
        });

        res.send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Erro ao buscar pokémons ativos."
        });
    }
};

// POST /api/pokemons/:pokemonId/tipos - Adicionar tipo ao pokémon
export const addTipoToPokemon = async (req, res) => {
    try {
        const { pokemonId } = req.params;
        const { tipoId } = req.body;

        if (!tipoId) {
            return res.status(400).send({ message: "O campo 'tipoId' é obrigatório." });
        }

        const pokemon = await Pokemon.findByPk(pokemonId);
        if (!pokemon) {
            return res.status(404).send({ message: "Pokémon não encontrado." });
        }

        const tipo = await Tipo.findByPk(tipoId);
        if (!tipo) {
            return res.status(404).send({ message: "Tipo não encontrado." });
        }

        await pokemon.addTipo(tipo);

        res.status(200).send({
            message: `Tipo ${tipo.nome} adicionado ao pokémon ${pokemon.nome} com sucesso.`
        });

    } catch (error) {
        res.status(500).send({
            message: "Erro ao adicionar tipo ao pokémon.",
            error: error.message
        });
    }
};

// DELETE /api/pokemons/:pokemonId/tipos/:tipoId - Remover tipo do pokémon
export const removeTipoFromPokemon = async (req, res) => {
    try {
        const { pokemonId, tipoId } = req.params;

        const pokemon = await Pokemon.findByPk(pokemonId);
        if (!pokemon) {
            return res.status(404).send({ message: "Pokémon não encontrado." });
        }

        const tipo = await Tipo.findByPk(tipoId);
        if (!tipo) {
            return res.status(404).send({ message: "Tipo não encontrado." });
        }

        await pokemon.removeTipo(tipo);

        res.status(200).send({
            message: `Tipo ${tipo.nome} removido do pokémon ${pokemon.nome} com sucesso.`
        });

    } catch (error) {
        res.status(500).send({
            message: "Erro ao remover tipo do pokémon.",
            error: error.message
        });
    }
};

// GET /api/pokemons/:pokemonId/tipos - Buscar tipos de um pokémon
export const getPokemonTipos = async (req, res) => {
    try {
        const { pokemonId } = req.params;

        const pokemon = await Pokemon.findByPk(pokemonId, {
            include: [{
                model: Tipo,
                as: 'tipos',
                attributes: ['id', 'nome'],
                through: { attributes: [] }
            }]
        });

        if (!pokemon) {
            return res.status(404).send({ message: "Pokémon não encontrado." });
        }

        res.status(200).json(pokemon.tipos);

    } catch (error) {
        res.status(500).send({
            message: "Erro ao buscar tipos do pokémon.",
            error: error.message
        });
    }
};