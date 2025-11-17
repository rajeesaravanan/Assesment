require('dotenv').config()

const express = require('express')
const app = express()
const mongoose = require('mongoose')

const authRoutes = require('./routes/authRoutes')
const verifyToken = require('./middleware/verifyToken')
const categoryRoutes = require('./routes/categoryRoutes')
const productRoutes = require('./routes/productRoutes')
const errorMiddleware = require('./middleware/error')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))



app.use('/auth', authRoutes)
app.use('/category', verifyToken, categoryRoutes)
app.use('/product', verifyToken, productRoutes)

app.use(errorMiddleware)

mongoose.connect('mongodb://localhost:27017/AssesmentDB')
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('Connection error: ', err))

const PORT = 3000 
app.listen(PORT, () => console.log(`Running on ${PORT}`))

