const express = require('express');
const controller = require('../controllers/itemController');
const router = express.Router();

router.route('/')
  .get(controller.getItems)
  .post(controller.createItem);

router.route('/:id')
  .get(controller.getItem)
  .put(controller.replaceItem)
  .patch(controller.updateItem)
  .delete(controller.deleteItem);

module.exports = router;
