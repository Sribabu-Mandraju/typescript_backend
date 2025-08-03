import express from 'express';
import { UserRepository } from '../repositories/user.repository';
import { CreateUserSchema } from '../validators/user.validator';

const router = express.Router();
const userRepo = new UserRepository();

router.post('/users', async (req, res, next) => {
  try {
    const validation = CreateUserSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json(validation.error);
    }

    const user = await userRepo.create(validation.data);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

router.get('/users', async (req, res, next) => {
  try {
    const users = await userRepo.findAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

export default router;