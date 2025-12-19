const express = require('express');
const router = express.Router();
const { Tag } = require('../models');

router.get('/', async (req, res) => {
  const tags = await Tag.findAll();
  res.json(tags);
});

router.post('/', async (req, res) => {
  const tag = await Tag.create({ name: req.body.name });
  res.status(201).json(tag);
});

module.exports = router;