const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String,
    ratings: Number,
    images: [
        {
            image: String
        }
    ],
    category: String,
    seller: String,
    stock: Number,
    numReviews: Number,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Product", productSchema);