import express, { Request, RequestHandler, Response } from "express"
import { createLink, getLink } from "./link.controller"
import { validateSchema } from "../../middleware/validate-schema"
import { linkBodySchema } from "./link.schema"

const router = express.Router()


router.get('/:id',getLink)
router.post('/',validateSchema(linkBodySchema),createLink)

export default router