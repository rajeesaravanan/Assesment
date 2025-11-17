const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    }, 
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category', 
        reuired: true
    }, 
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    
}, { timestamps: true})

module.exports = mongoose.model('Product', productSchema)