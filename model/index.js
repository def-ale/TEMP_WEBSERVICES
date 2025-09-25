import dbConfig from "../config/database.js";
import tipoModel from "./tipoModel.js";
import pokemonModel from "./pokemonModel.js";
import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  storage: dbConfig.storage,
  logging: dbConfig.logging
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.pokemons = pokemonModel(sequelize, Sequelize.DataTypes);
db.tipos = tipoModel(sequelize, Sequelize.DataTypes);

db.pokemons.belongsToMany(db.tipos, {
  through: "pokemons_tipos",
  as: "tipos",
  foreignKey: "pokemon_id"
});

db.tipos.belongsToMany(db.pokemons, {
  through: "pokemons_tipos",
  as: "pokemons",
  foreignKey: "tipo_id"
});

export default db;
