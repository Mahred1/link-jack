import express, { Request, RequestHandler, Response } from "express"
import { createLink, getLink } from "./link.controller"
import { validateSchema } from "../../middleware/validate-schema"
import { linkBodySchema } from "./link.schema"
import { rateLimiter } from "../../middleware/rate-limiter"

const router = express.Router()


router.get('/:id',rateLimiter(10),getLink)
router.post('/',rateLimiter(5),validateSchema(linkBodySchema),createLink)

export default router