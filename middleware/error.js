const errorMiddleware = (err, req, res, next)=>{
    console.log(new Date(), "Error:", err.message)

    res.status(err.statusCode||500).json({
        success:false,
        message: err.message||"Someting went wrong"
    })
}

module.exports = errorMiddleware