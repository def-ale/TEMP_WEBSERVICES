import dbConfig from "../config/database.js";
import pokemonModel from "./pokemon.model.js";
import tipoModel from "./tipo.model.js";
import SequelizePkg from "sequelize";

const { Sequelize } = SequelizePkg;

const sequelize = new Sequelize({
    dialect: dbConfig.dialect,
    storage: dbConfig.storage,
    logging: dbConfig.logging
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Carrega os modelos
db.pokemons = pokemonModel(sequelize, Sequelize);
db.tipos = tipoModel(sequelize, Sequelize);

// Define relacionamento Muitos-para-Muitos
// Um Pokémon pode ter muitos tipos (ex: Charizard é Fogo/Voador)
db.pokemons.belongsToMany(db.tipos, {
    through: "pokemon_tipos",
    as: "tipos",
    foreignKey: "pokemon_id"
});

// Um tipo pode pertencer a muitos Pokémons
db.tipos.belongsToMany(db.pokemons, {
    through: "pokemon_tipos",
    as: "pokemons",
    foreignKey: "tipo_id"
});

export default db;