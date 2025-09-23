
const express = require('express');
const router = express.Router();
const Shop = require('./models/Shop');

// Read all
router.get('/shop', async (req, res) => {
  try {
    const all = await Shop.find();
    res.json(all);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while reading shops' });
  }
});

// Create one
router.post('/shop', async (req, res) => {
  try {
    const { Art, Preis, Marke } = req.body;
    const item = new Shop({ Art, Preis, Marke });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Invalid payload' });
  }
});

// Read one
router.get('/shop/:id', async (req, res) => {
  try {
    const item = await Shop.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Shop does not exist!' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update (partial)
router.patch('/shop/:id', async (req, res) => {
  try {
    const { Art, Preis, Marke } = req.body;
    const item = await Shop.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Shop does not exist!' });

    if (Art !== undefined)   item.Art = Art;
    if (Preis !== undefined) item.Preis = Preis;
    if (Marke !== undefined) item.Marke = Marke;

    await item.save();
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while updating shop' });
  }
});

// Delete
router.delete('/shop/:id', async (req, res) => {
  try {
    const out = await Shop.deleteOne({ _id: req.params.id });
    if (out.deletedCount === 0) {
      return res.status(404).json({ error: 'Shop does not exist!' });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
