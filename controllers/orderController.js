const orderModel = require('../models/orderModel');
const productModel = require('../models/productModel');

//Create Order - api/v1/order
exports.createOrder = async (req, res, next) => {
    const cartItems = req.body;
    // VERY IMPORTANT: Use item.product.price and item.qty!
    const amount = Number(cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)).toFixed(2);

    // 1. Updating product stock first (and checking limits!)
    for (const item of cartItems) {
        const product = await productModel.findById(item.product._id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        if (product.stock < item.qty) {
            return res.status(400).json({
                success: false,
                message: `Product stock is not enough for ${product.name}`
            });
        }

        // Deduct stock in DB
        product.stock = product.stock - item.qty;
        await product.save();

        // Dynamically update the item's array so the Response looks magically up to date!
        item.product.stock = product.stock;
        console.log(item.product.stock, "ITEM-PRODUCT-STOCK");
    }

    // 2. Create the order specifically according to the orderSchema
    const order = await orderModel.create({
        cartItems,
        amount,
        status: 'pending'
    });

    res.json({
        success: true,
        message: 'Order created successfully',
        order
    })
}