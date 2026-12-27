import { RequestHandler } from "express";
import * as linkService from './link.services'
type linkParams = {
  id: string;
};

export const getLink: RequestHandler<linkParams> =async  (req, res) => {
  const id = req.params.id;
  const redirect = await linkService.getLink(id)

  return res.status(302).redirect(`http://${redirect?.trim()}`)
};


export const createLink:RequestHandler =async(req,res)=>{
  const redirect = await req.body.redirect

  if(!redirect){
    return res.sendStatus(500).json({redirect})
  
  }
  const link = await linkService.createLink(redirect)

  res.status(201).json({
    link:`localhost:3002/link/${link.id}`
  })
}