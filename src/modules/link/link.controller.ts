import { RequestHandler } from "express";
import * as linkService from './link.services'
type linkParams = {
  id: string;
};

export const getLink: RequestHandler<linkParams> =async  (req, res) => {
  const id = req.params.id;
  const redirect = await linkService.getLink(id)

  res.status(302).redirect(`${redirect}`)
};

