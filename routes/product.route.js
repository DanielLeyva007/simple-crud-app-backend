const express = require('express');
const router = express.Router();
const Product = require("../models/product.model.js");
const {getProducts, getProduct, createProduct, deleteProduct, updateProduct} = require('../controllers/product.controller.js');

router.get('/', getProducts);

router.get('/:id', getProduct);

router.post('/', createProduct)


// update a product

router.put('/:id', updateProduct);

module.exports = router;

// delete a product

router.delete('/:id', deleteProduct);