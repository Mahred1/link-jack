import express, { Request, RequestHandler, Response } from "express"
import { createLink, getLink } from "./link.controller"

const router = express.Router()


router.get('/:id',getLink)
router.post('/',createLink)

export default router