const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const auth = require('../middleware/auth');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

// setup uploads folder
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, uploadsDir); },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = file.fieldname + '-' + Date.now() + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

// create event (protected)
router.post('/', auth, async (req, res) => {
  try {
    const payload = req.body;
    payload.organizer = req.user._id;
    const ev = new Event(payload);
    await ev.save();
    res.status(201).json(ev);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// list events
router.get('/', async (req, res) => {
  const events = await Event.find().populate('organizer','name email');
  res.json(events);
});

// get single
router.get('/:id', async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id).populate('organizer','name email');
    if (!ev) return res.status(404).json({error:'Not found'});
    res.json(ev);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// upload image for event
router.post('/:id/upload', auth, upload.single('image'), async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id);
    if (!ev) return res.status(404).json({ error: 'Event not found' });
    // optional: check organizer owns event or admin
    if (ev.organizer && ev.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not allowed' });
    }
    ev.image = req.file ? `/uploads/${req.file.filename}` : ev.image;
    await ev.save();
    res.json({ image: ev.image });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
