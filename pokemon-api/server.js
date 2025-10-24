import express from "express";
import cors from "cors";
import db from "./models/index.js";
import pokemonRoutes from "./routes/pokemon.routes.js";
import tipoRoutes from "./routes/tipo.routes.js";

const app = express();

const corsOptions = {
    origin: "http://localhost:3000"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rota principal
app.get("/", (req, res) => {
    res.json({ message: "Bem-vindo à API Pokémon!" });
});

// Configurar rotas
pokemonRoutes(app);
tipoRoutes(app);

// Sincronizar banco de dados e iniciar servidor
const PORT = process.env.PORT || 4567;

const startServer = async () => {
    try {
        await db.sequelize.sync({ force: false });
        console.log("Banco de dados sincronizado.");

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}.`);
        });
    } catch (error) {
        console.error("Erro ao sincronizar banco de dados:", error);
    }
};

startServer();