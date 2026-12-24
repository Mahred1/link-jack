import { RequestHandler } from "express";

type linkParams = {
  id: string;
};

export const getLink: RequestHandler<linkParams> = (req, res) => {
  const id = req.params.id;
  return res.status(200).json({
    id,
  });
};
