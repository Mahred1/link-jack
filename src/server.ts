import express from "express";

const app = express()

app.get('/',(req,res)=>{
    res.status(200).send('worked')

})

app.listen(3002,()=>{
    console.log('server')
})