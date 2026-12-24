import express, { Request, RequestHandler, Response } from "express"
import { getLink } from "./link.controller"

const router = express.Router()


router.get('/:id',getLink)

export default router