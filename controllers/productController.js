const ProductModel = require('../models/productModel');

//Get All Products api/v1/products
exports.getProducts = async (req, res, next) => {
    const query = req.query.keyword ? {
        name: {
            $regex: req.query.keyword,
            $options: 'i'
        }
    } : {}
    const products = await ProductModel.find(query);
    res.json({
        success: true,
        message: 'Get All Products',
        products
    })
}
//Get Single Product api/v1/product/:id
exports.getSingleProduct = async (req, res, next) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            })
        }
        res.json({
            success: true,
            message: 'Get Single Product',
            product
        })
    } catch (error) {
        res.status(404).json({
            success: false,
            message: 'Product not found'
        })
    }
}