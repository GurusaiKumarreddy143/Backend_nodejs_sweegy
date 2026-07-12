const express = require('express');
const firmController = require('../controllers/firmController');
const verifyToken = require('../middlewares/verifyToken');


const router =express.Router();


router.post('/addFirm',verifyToken,firmController.addFirm);
router.get('/allFirms',firmController.getAllFirms);
router.get('/:firmId',firmController.getFirmById);
module.exports = router;