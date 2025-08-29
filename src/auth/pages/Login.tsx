import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
 
import { Button } from "@/components/ui/button"
import { Form,  FormControl,  FormField,  FormItem,  FormLabel,  FormMessage} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {  signValidationSchema } from "@/lib/validation/validation"
import {  useSigNInAccount } from "@/lib/rect-query/queriesAndMutation"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import Loader from "@/components/shared/Loader"
import { useToast } from "@/hooks/use-toast"
 


const Login = () => {

  const { toast } = useToast()


  let navigate =useNavigate()

  let[isloading,setIsloiding]=useState<boolean>(false)

  const form = useForm<z.infer<typeof signValidationSchema>>({
    resolver: zodResolver(signValidationSchema),
    defaultValues: {
     
      email: "",
      password: "",

    },
  })

  // Queries

  

  let {mutateAsync:signInAcoount}=useSigNInAccount()  

  
 
  // 2. Define a submit handler.
 async function onSubmit(values: z.infer<typeof signValidationSchema>) {
  setIsloiding(true)
    // Do something with the form values.
    // ✅ This will be type-safe and validated.

    
   

    let currentAccount= await signInAcoount({
      email:values.email,
      password:values.password
    })

    if(!currentAccount) {
      console.log('please sign again');
      setIsloiding(false)
      return   toast({
        title: "Invalid Account",
        variant: "error",
        description: " Please check the email and password",
      })

    } 
    console.log(currentAccount);

    setIsloiding(false) 
    localStorage.setItem('data',JSON.stringify( currentAccount))
    

    navigate('/')

  }
  return (
    <Form {...form}>
    <div className="sm:w-420 flex-center flex-col">
      <img src="/assets/images/logo.svg" alt="logo" />

      <h2 className="h3-bold md:h2-bold pt-5 sm:pt-12">
        Create a new account
      </h2>
      <p className="text-light-3 small-medium md:base-regular mt-2">
        To use snapgram, Please enter your details
      </p>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-5 w-full mt-4">
       

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Email</FormLabel>
              <FormControl>
                <Input type="text" className="shad-input" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Password</FormLabel>
              <FormControl>
                <Input type="password" className="shad-input" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="shad-button_primary">
          {isloading?<>

          <Loader/>
          </>:'Sign Up'}

        
        </Button>

        <p className="text-small-regular text-light-2 text-center mt-2">
          don't have an account?
          <Link
            to="/register"
            className="text-primary-500 text-small-semibold ml-1">
           register now
          </Link>
        </p>
      </form>
    </div>
  </Form>
  )
}

export default Login
