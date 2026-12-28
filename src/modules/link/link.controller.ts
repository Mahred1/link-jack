import { RequestHandler } from "express";
import * as linkService from './link.services'
type linkParams = {
  id: string;
};

export const getLink: RequestHandler<linkParams> =async  (req, res) => {
  const id = req.params.id;
  const longUrl = await linkService.getLink(id)

  return res.status(302).redirect(`http://${longUrl?.trim()}`)
};


export const createLink:RequestHandler =async(req,res)=>{
  const longUrl = await req.body.longUrl

  if(!longUrl){
    return res.sendStatus(500).json({longUrl})
  
  }
  const link = await linkService.createLink(longUrl)

  res.status(201).json({
    link:`localhost:3002/link/${link.id}`
  })
}