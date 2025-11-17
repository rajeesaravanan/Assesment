const express = require('express')

const router = express.Router()

const { create, get, getAll, update, remove } = require('../controller/categoryController')

const verifyToken = require("../middleware/verifyToken")
const access = require('../middleware/access')

router.post('/create', verifyToken,access('admin'), create)
router.get('/get/:id', verifyToken,access('admin'),get)
router.get('/getall', verifyToken, access('admin'),getAll)
router.put('/update/:id', verifyToken,access('admin'), update)

router.delete('/delete/:id', verifyToken,access('admin'), remove)


module.exports = router