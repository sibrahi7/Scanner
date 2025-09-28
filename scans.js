const express = require('express');
const router = express.Router();
const Scan = require('../models/Scan');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

// create scan
router.post('/', auth, async (req, res) => {
  try {
    const { itemId, itemData, priceAtScan, carbonAtScan, source } = req.body;
    let item = null;
    if (itemId) {
      item = await Item.findById(itemId);
    } else if (itemData) {
      if (itemData.barcode) item = await Item.findOne({ barcode: itemData.barcode });
      if (!item) item = await Item.create(itemData);
    } else {
      return res.status(400).json({ message: 'itemId or itemData required' });
    }

    const scan = await Scan.create({
      user: req.user._id,
      item: item._id,
      priceAtScan: priceAtScan ?? item.price,
      carbonAtScan: carbonAtScan ?? item.carbonFootprintKg,
      source: source || 'snapar'
    });

    await scan.populate('item');
    res.status(201).json(scan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// get scans
router.get('/', auth, async (req, res) => {
  try {
    const scans = await Scan.find({ user: req.user._id }).populate('item').sort({ createdAt: -1 });
    res.json(scans);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// delete scan
router.delete('/:id', auth, async (req, res) => {
  try {
    const scan = await Scan.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!scan) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
