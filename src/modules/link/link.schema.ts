import z from 'zod'


export const linkBodySchema = z.object({
    longUrl:z.string("Url must a string.").nonempty('Please provide the url.').min(1)
},"Please provide the Url to be shortend")
export type LinkBody = z.infer<typeof linkBodySchema>