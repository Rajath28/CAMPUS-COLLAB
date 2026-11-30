import { Router } from 'express';
import Event from '../models/Event.js';
const router = Router();

router.get('/', async (_req, res, next) => {
  try { res.json(await Event.find({ date: { $gte: new Date(Date.now() - 86400000) } }).sort({ date: 1 })); }
  catch (e) { next(e); }
});
router.post('/', async (req, res, next) => {
  try { res.status(201).json(await Event.create(req.body)); }
  catch (e) { if (e.name === 'ValidationError') return res.status(400).json({ message: e.message }); next(e); }
});
export default router;
