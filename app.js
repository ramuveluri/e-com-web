const express = require("express")
const userRouter = require("./src/router/user.routes.js")
const productRouter = require("./src/router/product.routes.js")
const app = express()

app.use(express.json())
app.use("/users",userRouter)
app.use("/products",productRouter)
module.exports = app