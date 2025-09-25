import express from "express";
import cors from "cors";
import db from "./model/index.js";

const app = express();

const corsOptions = {
    origin: "http://localhost:3000"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({ message: "Bem Vindo ao app!" });
});

const PORT = process.env.PORT || 4567;

(async () => {
try {
    await db.sequelize.sync();
    console.log("Banco de dados sincronizado.");
    
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    })
} catch (error) {
    console.log("Erro ao sincronizador dados.", error);
    
}
})() // <- esse parenteses serve para executar a funçao async sem precisar declarar uma variavel para ela
// substitui a necessidade das linhas abaixo: 
// const nomedafunc = async
// nomedafunc();