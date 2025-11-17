const User = require('../models/userModel')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')


exports.register = async(req, res, next) => {

    try{
        const { name, email, password, role } = req.body

        if(!password||password.length<6){
            throw { statusCode: 400, message: 'Password must have 6 charatedrs'}
        }

        const existingUser = await User.findOne({ email })
        if(existingUser) 
        throw { statusCode: 400, message: 'Email already exists'}

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({ name, email, password: hashedPassword, role})
        res.status(201).json({ message: `${user.role} registered successfully`, 
            user: {id: user._id, name: user.name, email: user.email, role: user.role  }})
    }catch(err){
        next(err)
    }

}

exports.login = async(req, res, next) => {

    try{
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if(!user)
           throw { statusCode:400, message: 'Invalid email'}

        const passwordCompare = await bcrypt.compare(password, user.password)
        if(!passwordCompare)
            throw { statusCode: 400, message: "Invalid password"}

        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,{ expiresIn: '1h'}
        )
        res.status(200).json({ message: `${user.role} logged in successfully`, token})

       

    }catch(err){
        next(err)

    }
}


