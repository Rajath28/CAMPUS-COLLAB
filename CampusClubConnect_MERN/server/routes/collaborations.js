import { Router } from 'express';
import Collaboration from '../models/Collaboration.js';
const router = Router();

router.get('/', async (_req, res, next) => {
  try { res.json(await Collaboration.find().sort({ createdAt: -1 }).limit(100)); }
  catch (e) { next(e); }
});
router.post('/', async (req, res, next) => {
  try { res.status(201).json(await Collaboration.create(req.body)); }
  catch (e) { if (e.name === 'ValidationError') return res.status(400).json({ message: e.message }); next(e); }
});
export default router;
