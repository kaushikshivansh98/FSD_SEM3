const router = require('express').Router();
const Student = require('../models/Student');

router.post('/', async (req, res) => {
  try {
    res.status(201).json(await Student.create(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    res.json(await Student.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const s = await Student.findByIdAndUpdate(req.params.id, req.body,
      { returnDocument: 'after', runValidators: true });
    s ? res.json(s) : res.status(404).json({ error: 'Student not found' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const s = await Student.findByIdAndDelete(req.params.id);
    s ? res.json({ message: 'Student deleted' })
      : res.status(404).json({ error: 'Student not found' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
