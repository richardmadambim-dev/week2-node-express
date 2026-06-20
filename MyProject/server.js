require("dotenv").config()

const http = require("http")

const express = require("express")

const router = require("express").Router()

const server = express()

const app = http.createServer(server)

const path = require("path");

const port = process.env.PORT

server.use(express.json())


const middleware = async(req, res, next) => {
    console.log(`Requesting ${req.path} ...`)
    next()
}


server.use('/', middleware, router.get('/', (req, res) => {
    res.send(`Dora's home`);
    console.log('My Week 2 API!')}
));

server.use('/user', middleware, router.post('/', async (req, res) => {
    console.log(req.body); 
    const { name, email } = req.body; 

    if(!name){
        res.status(400).json({
            "err": "name required"
        })
    }
    
    res.send(`Hello ${name}`);
    console.log(`Hello ${name}`);
}),

router.get('/:id', middleware, async(req, res)=>{
    const {id} = req.params
    res.send(`User ${id} profile`)
})

);

const start = () => {
    app.listen(port, () =>{
        console.log("this  listening to port 5000...")
    })
}

start()





