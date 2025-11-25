import z from "zod";

export const contactFormSchema = z.object({
    name : z.string().min(2,'Name Must Be At Least 2 Characters'),
    email:z.string().email('Please Enter The Valid Email'),
    message:z.string().min(10,'Message Must Be At List 10 Characters')
})
export type ContactFormData= z.infer<typeof contactFormSchema>