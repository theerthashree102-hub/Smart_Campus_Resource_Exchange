const mongoose = require('mongoose');
const Item = require('../models/Item');

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

exports.getItems = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.available !== undefined) filter.available = req.query.available === 'true';
    if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json({ count: items.length, items });
  } catch (err) { next(err); }
};

exports.getItem = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid item ID' });
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) { next(err); }
};

exports.createItem = async (req, res, next) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ message: 'Item created successfully', item });
  } catch (err) { next(err); }
};

exports.replaceItem = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid item ID' });
    const allowed = ['title', 'description', 'category', 'condition', 'exchangeType', 'ownerName', 'contactEmail', 'available'];
    const payload = {};
    for (const key of allowed) if (req.body[key] !== undefined) payload[key] = req.body[key];
    // PUT is a full replacement of the editable resource fields.
    const required = ['title', 'description', 'category', 'ownerName', 'contactEmail'];
    const missing = required.filter((key) => payload[key] === undefined);
    if (missing.length) return res.status(400).json({ message: `PUT requires: ${missing.join(', ')}` });
    const item = await Item.findByIdAndUpdate(req.params.id, payload, {
      new: true, runValidators: true, overwrite: false
    });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item replaced successfully', item });
  } catch (err) { next(err); }
};

exports.updateItem = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid item ID' });
    const allowed = ['title', 'description', 'category', 'condition', 'exchangeType', 'ownerName', 'contactEmail', 'available'];
    const payload = {};
    for (const key of allowed) if (req.body[key] !== undefined) payload[key] = req.body[key];
    if (!Object.keys(payload).length) return res.status(400).json({ message: 'Provide at least one field to update' });
    const item = await Item.findByIdAndUpdate(req.params.id, { $set: payload }, {
      new: true, runValidators: true
    });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item updated successfully', item });
  } catch (err) { next(err); }
};

exports.deleteItem = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid item ID' });
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully', item });
  } catch (err) { next(err); }
};
