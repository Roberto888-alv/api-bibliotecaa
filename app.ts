import express from "express";
import { AppDataSource } from "./data-source";
import { criarEmprestimo } from "./controller/emprestimo.controller";

const app = express();
app.use(express.json());

AppDataSource.initialize().then(() => {
  app.post("/api/emprestimos", criarEmprestimo);
  app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
});
