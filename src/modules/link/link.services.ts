import { db } from "../../prisma/db"

export const getLink = async (id:number)=>{
    
    const link = await db.orm.public.Link.where({id}).select('longUrl').first()
    return link?.longUrl
}

export const createLink = async (longUrl:string)=>{
    const link = await db.orm.public.Link.create({
        longUrl
    })
    return link.id
} 