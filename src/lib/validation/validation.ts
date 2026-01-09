
import { z } from "zod"

export const registerValidationSchema = z.object({
    username: z.string().min(4, {
      message: "Username must be at least 4 characters.",
    }),
    name: z.string().min(4, {
        message: "name must be at least 4 characters.",
      }).regex(/^[a-zA-Z\s]+$/, {
        message: "Password must contain only letters (no numbers or special characters).",
      }),
    email: z.string().email().regex(/[a-zA-Z]{4,}[0-9]+@(gmail|yahoo)\.com$/,'should have at least 4  characters followed by at least one number'),
    password: z.string().min(8, {
        message: "password must be at least 8 characters.",
      }),
  })
export const signValidationSchema = z.object({
  
    email: z.string().email().regex(/[a-zA-Z]{4,}[0-9]+@(gmail|yahoo)\.com$/,'should have at least 4  characters followed by at least one number'),
    password: z.string().min(8, {
        message: "password must be at least 8 characters.",
      }),
  })
  export const postFormValidationSchema = z.object({
  
    caption:z.string().min(2,{
      message: "caption must be at least 2 characters.",
    }).max(1000),
    location:z.string().min(2,{
      message: "location must be at least 2 characters.",
    }).max(1000),
    file:z.custom<File[]>(),
    tags:z.string().min(2,{
      message: "tags must be at least 2 characters.",
    }),
  })
  
  export const ProfileValidation = z.object({
  
    name:z.string().min(4,{
      message: "name must be at least 4 characters.",
    }).max(1000).regex(/^[a-zA-Z\s]+$/, {
      message: "Password must contain only letters (no numbers or special characters).",
    }),
    username:z.string().min(4,{
      message: "username must be at least 4 characters.",
    }).max(1000),
    file:z.custom<File[]>(),

    bio:z.string().min(4,{
      message: "bio must be at least 4 characters.",
    }),
    email: z.string().email(),

  })