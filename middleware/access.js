module.exports = function (accessRole){
    return ( req, res, next) => {
        const userRole = req.userRole
        if(userRole !== accessRole){
            return res.json({ msg: 'Access Denied, Admn only'})
        }

        next()
    }
    
}