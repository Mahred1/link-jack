import { RequestHandler } from "express";
import * as linkService from "./link.services";
import { decodeId, encodeId } from "../../lib/url";
type linkParams = {
  id: string;
};

export const getLink: RequestHandler<linkParams> = async (req, res) => {
  const decodedId = decodeId(req.params.id);

  if (!decodedId) {
    return createAppError("Wrong url", 400);
  }

  const longUrl = await linkService.getLink(decodedId);

  if (!longUrl) {
    return res.status(404).json({"error":'url not found'})
  };

  return res.status(302).redirect(`http://${longUrl?.trim()}`);
};

export const createLink: RequestHandler = async (req, res) => {
  const longUrl = await req.body.longUrl;

  if (!longUrl) {
    createAppError("Please Provide the url", 400);
  }
  const id = await linkService.createLink(longUrl);
 const encodedId = encodeId(id)

  res.status(201).json({
    link: `localhost:3002/link/${encodedId}`,
  });
};
