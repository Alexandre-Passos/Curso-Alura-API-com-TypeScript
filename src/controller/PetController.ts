import { Request, Response } from "express";

let listaDePets = [];

export default class PetController {


    criarPet(req: Request, res: Response) {
        let novoPet = req.body;
        listaDePets.push(novoPet);

        return res.status(201).json(novoPet);
    }
}