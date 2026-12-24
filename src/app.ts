import express from "express"
import linkRouter from "./modules/link/link.routes"



export const app = express()


app.use(express.json())

app.use('/link',linkRouter)