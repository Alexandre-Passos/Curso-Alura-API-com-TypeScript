import express, { Response } from "express";
import router from "./routes";
/* Configuração do TypeORM */
import "reflect-metadata"
import { AppDataSource } from "./config/dataSource";

AppDataSource.initialize().then(() => {
  console.log("Conexão com o banco de dados estabelecida");
}).catch((erro) => {
  console.log(erro);
});


const app = express();
app.use(express.json());
router(app);

app.get("/", (_, res: Response) => {
  res.send("Bem-vindo ao curso de API com TypeScript");
});

function criaPet(id: number, nome: string, especie: string, idade: number, adotado: boolean) {
  return {
    id,
    nome,
    especie,
    idade,
    adotado,
  };
}

let id = 0;
function geraId() {
  id = id + 1;
  return id;
}

app.post("/pets", (_, res) => {
  const pet1 = criaPet(geraId(), "Bolt", "cachorro", 3, false);
  const pet2 = criaPet(geraId(), "Mel", "gato", 2, false);

  res.send([pet1, pet2]);
});

export default app;
