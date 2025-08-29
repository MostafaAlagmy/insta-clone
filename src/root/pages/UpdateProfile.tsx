import { Button } from "@/components/ui/button"
import { usegetUserById, useupdateUser } from "@/lib/rect-query/queriesAndMutation"
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router-dom";



import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { useUserContext } from "@/context/Context";
import { ProfileValidation } from "@/lib/validation/validation";
import ProfileUploader from "@/components/shared/ProfileUploader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Loader from "@/components/shared/Loader";
import { useEffect } from "react";

const UpdateProfile = () => {

    let navigate=useNavigate()

    let {id}=useParams()

    const { user, setUser }=useUserContext()

    const form = useForm<z.infer<typeof ProfileValidation>>({
        resolver: zodResolver(ProfileValidation),
        defaultValues: {
          file: [],
          name:user? user.name:'',
          username: user? user.username:'',
          email: user? user.email:'',
          bio: user.bio || "",
        },
      });
      const { reset } = form;

      let {data:currentUser}=usegetUserById(id||'')
      console.log(currentUser,'ssssssssss');

   

   
    

    let {mutateAsync:updateProfile,isPending:isloading}=useupdateUser()

    const handleUpdate = async (value: z.infer<typeof ProfileValidation>) => {
        if(currentUser){

        
        const updatedUser = await updateProfile({
          userId: currentUser.$id,
          name: value.name,
          bio: value.bio,
          file: value.file,
          imageurl: currentUser.imageurl,
          imageid: currentUser.imageid ,
        });
        if(!updatedUser){
            console.log('probleeeeeeeeeeeeem');
            return 'nooooooooooooooo'
            
        }
          setUser({
           ...user,
           name: updatedUser?.name,
           bio: updatedUser?.bio,
          imageurl: updatedUser?.imageurl,
         });
         return navigate(`/profile/${id}`);
      };
    }

    useEffect(() => {
        if (currentUser) {
          reset({
            file: [],
            name: currentUser.name,
            username: currentUser.username,
            email: currentUser.email,
            bio: currentUser.bio || "",
          });
        }
      }, [currentUser]);
    
      
    
       if(!currentUser ){
        return  <div className="flex-center w-full h-full">
            <Loader/>

        </div>
       }

  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="flex-start gap-3 justify-start w-full max-w-5xl">
          <img
            src="/assets/icons/edit.svg"
            width={36}
            height={36}
            alt="edit"
            className="invert-white"
          />
          <h2 className="h3-bold md:h2-bold text-left w-full">Edit Profile</h2>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleUpdate)}
            className="flex flex-col gap-7 w-full mt-4 max-w-5xl">
            <FormField
              control={form.control}
              name="file"
              render={({ field }) => (
                <FormItem className="flex">
                  <FormControl>
                    <ProfileUploader
                      fieldChange={field.onChange}
                      mediaUrl={currentUser.imageurl}
                    />
                  </FormControl>
                  <FormMessage className="shad-form_message" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="shad-form_label">Name</FormLabel>
                  <FormControl>
                    <Input type="text" className="shad-input" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="shad-form_label">Username</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      className="shad-input"
                      {...field}
                      disabled
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="shad-form_label">Email</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      className="shad-input"
                      {...field}
                      disabled
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="shad-form_label">Bio</FormLabel>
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
                disabled={isloading}>
                {isloading && <Loader />}
                Update Profile
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default UpdateProfile
