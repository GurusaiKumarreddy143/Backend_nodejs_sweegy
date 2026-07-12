const express = require('express') 

const productController = require('../controllers/productController')


const router = express.Router()


router.post("/add-product/:firmId",productController.addProduct);
router.get('/products',productController.getProduct);
router.get('/productById/:firmId', productController.getProductByFirmId);
router.delete('/:productId',productController.deleteProductById)

module.exports = router