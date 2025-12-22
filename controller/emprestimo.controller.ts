import { Request, Response } from "express";
export const criarEmprestimo = async (req: Request, res: Response) => {
  res.json({ mensagem: "Emprestimo criado (exemplo)" });
};
