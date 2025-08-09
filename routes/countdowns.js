const express = require('express');
const router = express.Router();
const Countdown = require('../models/Countdown');

// List all countdowns
router.get('/', async (req, res) => {
  try {
    const countdowns = await Countdown.find().sort({ targetDate: 1 });
    res.render('countdown/index', { title: 'Countdowns', countdowns });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Add countdown form
router.get('/add', (req, res) => {
  res.render('countdown/add', { title: 'Add Countdown' });
});

// Handle add countdown
router.post('/add', async (req, res) => {
  try {
    const { title, targetDate } = req.body;
    await Countdown.create({ title, targetDate });
    res.redirect('/countdowns');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Edit countdown form
router.get('/edit/:id', async (req, res) => {
  try {
    const countdown = await Countdown.findById(req.params.id);
    res.render('countdown/edit', { title: 'Edit Countdown', countdown });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Handle edit countdown
router.post('/edit/:id', async (req, res) => {
  try {
    const { title, targetDate } = req.body;
    await Countdown.findByIdAndUpdate(req.params.id, { title, targetDate });
    res.redirect('/countdowns');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Delete countdown
router.get('/delete/:id', async (req, res) => {
  try {
    await Countdown.findByIdAndDelete(req.params.id);
    res.redirect('/countdowns');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
