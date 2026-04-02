const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const {PrismaClient} = require("@prisma/client")
const prisma = new PrismaClient()


const signup = async(req, res)=>{
    try {
        const {email, password, name} = req.body
    if(!email || !password){
        return res.status(400).json({
            "message":"Email or password is missing"
        })
    }
    const hashedPassword = await bcrypt.hash(password,10)
    const createdUser = await prisma.user.create({
        data:{
            name: name,
            email: email,
            password: hashedPassword
        }
    })
    return res.status(200).json(createdUser)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            "error":error
        })
    }
}

const login = async(req, res)=>{
    try {
        const {email, password} = req.body  
    if(!email || !password){
        return res.status(400).json({
            "message":"Email or password is missing"
        })
    }
    const user = await prisma.user.findUnique({
        where:{
            email: email
        }
    })
    if(!user){
        return res.status(404).json({
            "message":"User not found"
        })
    }
    const isValidPassword = await bcrypt.compare(password, user.password)
    if(!isValidPassword){
        return res.status(401).json({
            "message":"Invalid password"
        })
    }
    const objectForToken = {
        id: user.id,
        email: user.email,
        name: user.name
    }

    const token = jwt.sign(objectForToken, process.env.JWT_SECRET, {
        expiresIn: "24h"
    })
    return res.status(200).json({
        "success": true,
        "token": token
    })
    } catch (error) {
        console.log(error)
        res.status(500).json({  
            "error":error
        })
    }
}

const createTodo = async (req,res)=>{
    try {
        let complete = false;
        const {title, completed} = req.body
        if(completed){
            complete = completed
        }
        if(!title){
            return res.status(400).json({
                "message":"Title is missing"
            })
        }
        const createdTodo = await prisma.todo.create({
            data:{
                title: title,
                completed: complete,
                userId: req.user.token.id
            }

        })
        return res.status(200).json(createdTodo)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            "error": error
        })
    }
}

const getAllTodos = async (req, res) => {

    try {
        const todos = await prisma.todo.findMany({
            where:{
                userId: req.user.token.id
            }
        })
        return res.status(200).json(todos)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            "error": error
        })
    }
}

const getASingleTodo = async (req, res) => {
    try {
        const todo = await prisma.todo.findUnique({
            where:{
                id: req.params.id,
                userId: req.user.token.id
            }
        })
        if(!todo){
            return res.status(404).json({
                "message":"Todo not found"
            })
        }
        if(todo.userId !== req.user.token.id){
            return res.status(403).json({
                "message":"Unauthorized access"
            })
        }
        return res.status(200).json(todo)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            "error": error
        })
    }
}

const updateTodo = async (req, res) => {

    try {
        const todo = await prisma.todo.findUnique({
            where:{
                id: req.params.id,
                userId: req.user.token.id
            }
        })
        if(!todo){
            return res.status(404).json({
                "message":"Todo not found"
            })
        }
        if(todo.userId !== req.user.token.id){
            return res.status(403).json({
                "message":"Unauthorized access"
            })
        }
        const {title, completed} = req.body
        const updatedTodo = await prisma.todo.update({
            where:{
                id: req.params.id,
                userId: req.user.token.id
            },
            data:{
                ...(title && {title}),
                ...(completed !== undefined && {completed})
            }
        })
        return res.status(200).json(updatedTodo)
    } catch (error) {
        console.log(error)
        res.status(500).json({
            "error": error
        })
    }
}


const deleteTodo = async (req, res) => {

    try {
        const todo = await prisma.todo.findUnique({
            where:{
                id: req.params.id,
                userId: req.user.token.id
            }
        })
        if(!todo){
            return res.status(404).json({
                "message":"Todo not found"
            })
        }
        if(todo.userId !== req.user.token.id){
            return res.status(403).json({
                "message":"Unauthorized access"
            })
        }
        const deletedTodo = await prisma.todo.delete({
            where:{
                id: req.params.id,
                userId: req.user.token.id
            }
        })
        return res.status(200).json({
            "message":"Todo deleted successfully",
            "todo": deletedTodo
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            "error": error
        })
    }
}


module.exports = {
    signup,
    login,
    createTodo,
    getAllTodos,
    getASingleTodo,
    updateTodo,
    deleteTodo
}