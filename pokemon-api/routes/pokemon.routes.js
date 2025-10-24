import express from "express";
import * as pokemons from "../controllers/pokemon.controller.js";

const router = express.Router();

// Rotas básicas CRUD
router.post("/", pokemons.create);
router.get("/", pokemons.findAll);
router.get("/ativos", pokemons.findAllAtivos);
router.get("/:id", pokemons.findOne);
router.put("/:id", pokemons.update);
router.delete("/:id", pokemons.remove);

// Rotas para relacionamentos
router.post("/:pokemonId/tipos", pokemons.addTipoToPokemon);
router.delete("/:pokemonId/tipos/:tipoId", pokemons.removeTipoFromPokemon);
router.get("/:pokemonId/tipos", pokemons.getPokemonTipos);

export default app => {
    app.use('/api/pokemons', router);
};