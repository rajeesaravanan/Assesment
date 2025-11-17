const Category= require('../models/categoryModel')


exports.create= async (req, res) => {

    try{

        const { categoryName}=req.body
        if(!categoryName){
            return res.json('Category name is required')
        }
        const existingCategoryName = await Category.findOne({ categoryName: categoryName, userId: req.userId})
        if(existingCategoryName){
            return res.json({msg: 'Category already exists'})
        }

        const category = new Category({
            categoryName: categoryName,
            userId: req.userId
        })

        await category.save()
        res.status(200).json({msg:'Category created successfully', category})
    }catch(err){
console.error(err)
        res.status (500).json({msg:'Server error'})
    }
}
exports.get =async(req, res)=> {

    
    try{

        const category = await Category.findOne({_id: req.params.id, userId: req.userId})

         if(!category){
            return res.status(404).json({ msg: 'Categroy not found'})
      }
          return res.json(category)
    
}catch(err){
res.status(500).json({ msg: 'Server error'})
    }
}


exports.getAll=async(req, res)=> {
    try{

        const categories = await Category.find({ userId: req.userId})
        res.json(categories)

    }catch(err){
        res.status(500).json({ msg: 'Server error'})
    }
}


exports.update=async(req, res)=>{
    try{

        const { categoryName } = req.body
        const category = await Category.findOne({ _id: req.params.id})
        if(!category){
            return res.json({msg:'Category not found'})
        }

        category.categoryName = categoryName||category.name
        await category.save()
        res.json({msg:'updated successfully', category})
    }catch(err){

        res.status(500).json({ msg: 'Server error'})
    }
}

exports.remove = async(req, res)=>{
    try{

        const category = await Category.findOneAndDelete({_id: req.params.id, userId: req.userId})

        if(!category){return res.status(404).json({ msg: 'Category not found'})}
        return res.json({ msg: 'Deleted successfully'})

    }catch(err){
        res.status(500).json({ msg: 'server error'})

    }
}


