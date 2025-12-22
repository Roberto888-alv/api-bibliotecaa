import "reflect-metadata";
import { DataSource } from "typeorm";
import { Autor } from "./entity/Autor";
import { Livro } from "./entity/Livro";
import { Usuario } from "./entity/Usuario";
import { Funcionario } from "./entity/Funcionario";
import { Emprestimo } from "./entity/Emprestimo";

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "db.sqlite",
  synchronize: true,
  entities: [Autor, Livro, Usuario, Funcionario, Emprestimo],
});
