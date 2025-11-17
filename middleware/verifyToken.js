const jwt = require('jsonwebtoken')

const decodeToken = (req)=> {
    const authHeader = req.headers.authorization
    if(!authHeader || !authHeader.startsWith('Bearer ')) return null


    try{
        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET); 
        return decoded
    
        

    }catch(err){
        console.error("Invalid Token: ", err.message)
          return null
    }
}

const verifyToken = (req, res, next )=> {
    const decoded = decodeToken(req)

    console.log('decpded user id', decoded)
    if(!decoded){
        return res.status(401).json({ msg: 'Unauthoried'})
    }
    req.userId = decoded.userId,
    req.userRole = decoded.role
    next()
}

module.exports = verifyToken
