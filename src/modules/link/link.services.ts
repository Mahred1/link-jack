import { db } from "../../prisma/db"

export const getLink = async (id:string)=>{
    const link = await db.orm.public.Link.where({id}).select('redirect').first()
    return link?.redirect
}

export const createLink = async (redirect:string)=>{
    const link = await db.orm.public.Link.create({
        redirect
    })
    return link
} 