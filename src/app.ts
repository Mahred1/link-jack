import express from "express"
import linkRouter from "./modules/link/link.routes"
import { errorHandler } from "./middleware/error-handler"



export const app = express()


app.use(express.json())

app.use('/',linkRouter)


app.use(errorHandler)