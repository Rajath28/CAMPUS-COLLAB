import { Router } from 'express';
import Club from '../models/Club.js';
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = req.query.category && req.query.category !== 'All' ? { category: req.query.category } : {};
    res.json(await Club.find(filter).sort({ name: 1 }));
  } catch (e) { next(e); }
});
router.post('/', async (req, res, next) => {
  try { res.status(201).json(await Club.create(req.body)); }
  catch (e) { if (e.name === 'ValidationError') return res.status(400).json({ message: e.message }); next(e); }
});
export default router;
