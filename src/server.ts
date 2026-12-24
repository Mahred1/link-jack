import express from "express";
import { app } from "./app";
 const PORT = 3002

app.listen(PORT,()=>{
    console.log(`Server started at ${PORT}`)
})