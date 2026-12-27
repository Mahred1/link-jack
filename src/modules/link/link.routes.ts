import express, { Request, RequestHandler, Response } from "express"
import { createLink, getLink } from "./link.controller"

const router = express.Router()


router.get('/:id',getLink)
router.post('/create',createLink)

export default router