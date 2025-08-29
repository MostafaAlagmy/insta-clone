import { Models } from "appwrite"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { postFormValidationSchema } from "@/lib/validation/validation"
import FileUploader from "./FileUploader"
import { Textarea } from "../ui/textarea"
import { useNavigate } from "react-router-dom"
import { usecreatePost, useUpdatePost } from "@/lib/rect-query/queriesAndMutation"
import { useUserContext } from "@/context/Context"
import Loader from "./Loader"

type postformProps={
    action:'create'|'update',
    post?:Models.Document 
}
const PostForm = ({action,post}:postformProps) => {
    if(post){
        console.log(post.caption);
        
    }

    let navigate=useNavigate()

    let {user}=useUserContext()

    // Queries 

    let {mutateAsync:createPost,isPending:iscreatingPost}=usecreatePost()
    let {mutateAsync:upadePost,isPending:isUpdateingPost}= useUpdatePost()
    



    const form = useForm<z.infer<typeof postFormValidationSchema>>({
        resolver: zodResolver(postFormValidationSchema),
        defaultValues: {
        caption:post?post.caption: "",
          tags: post?post.tags.join(','): "",
          location: post?post.location: "",

          file: [],
        },
        shouldUnregister: false,
      })

     
      // 2. Define a submit handler.
    async  function onSubmit(values: z.infer<typeof postFormValidationSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        if(action=='update' && post){
           
            let newPost= await upadePost({
                ...values,
                postId:post?.$id,
                imageId:post?.imageid,
                imageUrl:post?.image

            }
              
            )
            if(!newPost) {
                console.log('problem happen 11');
                
            }else
            {
                console.log('succeed');
                navigate('/')
                return 'yes'
            }
            
        }
        console.log(values)
        let newPost=await createPost({
            ...values,
            userId:user.id,
            

        })
        if(!newPost) throw Error 
        navigate('/')

      }
      
    
  return (
    <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} 
    className="flex flex-col gap-9 w-full  max-w-5xl">
    <FormField
          control={form.control}
          name="caption"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Caption</FormLabel>
              <FormControl>
                <Textarea
                  className="shad-textarea custom-scrollbar"
                  {...field}
                />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
          />

          <FormField
          control={form.control}
          name="file"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Add Photos</FormLabel>
              <FormControl>
                <FileUploader 

                    fieldChange={field.onChange}
                    mediaUrl={post?.image}
                 
                />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Add Location</FormLabel>
              <FormControl>
                <Input type="text" className="shad-input" {...field} />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">
                Add Tags (separated by comma " , ")
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Art, Expression, Learn"
                  type="text"
                  className="shad-input"
                  {...field}
                />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />
      
      <div className="flex gap-4 items-center justify-end">
          <Button
            type="button"
            className="shad-button_dark_4"
            onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            type="submit"
            className="shad-button_primary whitespace-nowrap"
          >
            {iscreatingPost || isUpdateingPost ?<Loader/>:
            <>
            {action} Post
            </>
            
        }
           
            
          </Button>
        </div>
    </form>
  </Form>
  )
}

export default PostForm