import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
@Entity()
export class Emprestimo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  devolvido: boolean;
}
