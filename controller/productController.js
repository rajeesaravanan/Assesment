const Product = require('../models/productModel')
const Category = require('../models/categoryModel')


exports.create = async (req, res) => {

    console.log("userId from the token:", req.userId)
    try{
        const { productName, quantity, categoryId }= req.body

        if(!productName||!quantity||!categoryId){
            return res.json({'msg': 'All fields are required'})
        }

        const categoryExists = await Category.findOne({ _id: categoryId})
        if(!categoryExists){
            return res.json({ msg: 'Category does not exists for this user'})
        }

        const product = new Product({
            productName,
            quantity,
            categoryId,
            userId: req.userId
        })

        await product.save()
        res.status(200).json({ msg: 'Product created successfullly', product})
    }catch(err){
        console.error(err)
        res.status(500).json({ msg: 'Server error'})
    }
}


exports.getAll = async(req, res)=> {
    try{
       const { page = 1, limit = 10, categoryId} = req.query;

       const query = { userId:req.userId}

       if(categoryId) query.categoryId = categoryId

       const products = await Product.find(query)
       .populate('categoryId', 'categoryname').skip((page -1)*limit).limit(Number(limit))
       

       res.json({total: await Product.countDocuments(query), page, limit, data: products})
    }catch(err){
        console.error(err)
        res.status(500).json({msg: 'Server error'})
    }
}


exports.get = async(req, res)=> {
    try{
        const product = await Product.findOne({ _id: req.params.id, userId: req.userId }).populate("categoryId", 'categoryName')
        if(!product){
            return res.json({msg: 'Product not found'})
        }

        res.json(product)
    }catch(err){
        res.status(500).json({msg: 'server error'})
    }

}

exports.update = async (req, res) => {
    try{
        const { productName, quantity, categoryId}=req.body
        const product = await Product.findOne({_id: req.params.id, userId: req.userId})

        if(!product){
            return res.json({msg: 'Product not found'})
        }
        if(productName) product.productName = productName
        if(quantity) product.quantity = quantity
        if(categoryId) product.categoryId = categoryId

        await product.save()
        res.json({msg: 'Product updated: ', product})
    }catch(err){
        res.status(500).json({msg: 'server error'})
    }
}

exports.remove=async(req, res) => {
    try{
        const product = await Product.findOneAndDelete({_id: req.params.id, userId: req.userId})
        if(!product) return res.status(404).json({msg: 'Product not found'})

            res.json({msg: 'Product deleted'})
    }catch(err){
        res.status(500).json({ msg: 'server error'})
    }
}

