const express = require('express')
const router = express.Router()

const verifyToken = require("../middleware/verifyToken")

const {create, getAll, get, update, remove} = require('../controller/productController')


router.post('/create', verifyToken, create)
router.get('/getAll', verifyToken, getAll)
router.get('/get/:id', verifyToken, get)
router.put('/update/:id', verifyToken, update)
router.delete('/delete/:id', verifyToken, remove)

module.exports = router