import express from 'express';
import PetController from '../controller/PetController';

const router = express.Router();

const petController = new PetController();

router.post('/pets', petController.criarPet);

export default router;