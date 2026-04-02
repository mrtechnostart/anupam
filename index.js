require("dotenv").config()
const express = require("express")
const { userRouter } = require("./router/userRouter")
const { loginRouter } = require("./router/loginRouter")
const app = express()

app.use(express.json())
app.use("/todo", userRouter)
app.use("/", loginRouter)


const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log(`Listening At Port ${PORT}`)
})

