const vendorController = require('../controllers/vendorController');
const express = require('express');

const router = express.Router();

router.post('/register',vendorController.venderRegister);
router.post('/login',vendorController.venderLogin);
router.get('/allVendors',vendorController.getVendors);
router.get('/single-vendor/:id',vendorController.getVendorById);
module.exports = router;