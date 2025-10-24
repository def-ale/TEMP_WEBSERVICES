import express from "express";
import * as tipos from "../controllers/tipo.controller.js";

const router = express.Router();

// Rotas básicas CRUD
router.post("/", tipos.create);
router.get("/", tipos.findAll);
router.get("/:id", tipos.findOne);
router.put("/:id", tipos.update);
router.delete("/:id", tipos.remove);

// Rotas para relacionamentos
router.get("/:tipoId/pokemons", tipos.getTipoPokemons);

export default app => {
    app.use('/api/tipos', router);
};