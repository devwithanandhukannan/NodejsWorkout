const express = require('express');
const router = express.Router();
const ProductController  = require('../controller/product_controller')

router.post('/add',ProductController.createProduct)
router.get('/all',ProductController.getProduct)
router.get('/:id',ProductController.getProductByID)
router.put('/:id',ProductController.updateProduct)
router.delete('/:id',ProductController.deleteProduct)

module.exports= router