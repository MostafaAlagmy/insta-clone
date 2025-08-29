import GridPostList from "@/components/shared/GridPostList";
import Loader from "@/components/shared/Loader";
import PostStats from "@/components/shared/PostStats";
import { Button } from "@/components/ui/button";
import { useUserContext } from "@/context/Context"
import { useCrateComment, usedeletePost, useGetComments, usegetPostById, usegetUserPosts } from "@/lib/rect-query/queriesAndMutation"
import { multiFormatDateString } from "@/lib/utils";
import { Models } from "appwrite";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"

const PostDetails = () => {

  // states
  let[comment,setComment]=useState<string>('')

 

    // navigate
    const navigate = useNavigate();


    // params
    let {id}=useParams()

    //user information
    let{user}=useUserContext()

    
    useEffect(()=>{
        console.log('helooooooooo');
        
        let x=document.querySelector('.post_details-container')
        if(x){
            x.scrollTo(0,0)
            console.log('yesmaaaaaaaaan');
            
        

        }else{
            console.log('nooooooooooo');
            
        }
       
    },[id])

 let {mutateAsync:createComment}=useCrateComment()
  
 

  
  let {data:Comments}=useGetComments(id ||'' )

    

    //Queries
    
    let{data:post,isPending:ispostsLoading}=usegetPostById(id||'')

    let{data:userposts,isPending:isuserpostsLoading}=usegetUserPosts(post?.creator.$id||'')
    let{mutateAsync:deletePost,isPending:ispostDeleting}=usedeletePost()

   

    
   const userPosts=userposts?.documents.filter((posts:Models.Document)=>posts.$id!==post?.$id)

    
    //handleDeletePost
  async  function handleDeletePost(){
        if(post){
            let x= await  deletePost({postId:post.$id, imageId:post.imageid})
            console.log(x);
            if(x){
                navigate(-1)

            }
           
            

        }
   


    }
    // handleComment
    async function  handleComment(e:React.FormEvent){
        e.stopPropagation();
        e.preventDefault()
        if(comment==''){
          return false
        }
        
        
        
        let newComment = await createComment({
      
          content:comment,
          userId:user.id as string,
          postId:post?.$id as string,
          parent:null
        })
        if(!newComment) console.log('problem');
        const commentInput = document.querySelector('#inputCooment') as HTMLInputElement | null;
        if (commentInput) {
          commentInput.value = ''; // فقط قم بتحديث القيمة إذا كان العنصر موجودًا
        }
       
       
        
        if (newComment) {
          Comments?.push(newComment); // فقط أضف إذا كان newComment موجودًا
        } else {
          console.log('problem'); // تعامل مع الخطأ هنا
        }
        
        
        
       }
    

  return (
    <div className="post_details-container">
        <div className="hidden md:flex max-w-5xl w-full">
        <Button
          onClick={() => navigate(-1)}
          variant="ghost"
          className="shad-button_ghost">
          <img
            src={"/assets/icons/back.svg"}
            alt="back"
            width={24}
            height={24}
          />
          <p className="small-medium lg:base-medium">Back</p>
        </Button>


        </div>
        {ispostsLoading &&!post ?<><Loader/></>:(
      <div className="post_details-card">
       
        <img

          src={post?.image}
          alt="creator"
          className="post_details-img"
        />
       

        <div className="post_details-info">
          <div className="flex-between w-full ح-3">
            <Link
              to={`/profile/${post?.creator.$id}`}
              className="flex items-center gap-3">
              <img
                src={
                  post?.creator.imageurl  ||
                  "/assets/icons/profile-placeholder.svg"
                }
                alt="creator"
                className="w-8 h-8 lg:w-12 lg:h-12 rounded-full"
              />
              <div className="flex gap-1 flex-col">
                <p className="base-medium lg:body-bold text-light-1">
                  {post?.creator.name}
                </p>
                <div className="flex-center gap-2 text-light-3">
                  <p className="subtle-semibold lg:small-regular ">
                    {multiFormatDateString(post?.$createdAt)}
                  </p>
                  •
                  <p className="subtle-semibold lg:small-regular">
                    {post?.location}
                  </p>
                </div>
              </div>
            </Link>

            <div className="flex-center gap-4">
              <Link
                to={`/update-post/${post?.$id}`}
                className={`${user.id !== post?.creator.$id && "hidden"}`}>
                <img
                  src={"/assets/icons/edit.svg"}
                  alt="edit"
                  width={24}
                  height={24}
                />
              </Link>

              <Button
                onClick={handleDeletePost}
                variant="ghost"
                className={`ost_details-delete_btn ${
                  user.id !== post?.creator.$id && "hidden"
                }`}>
                  {ispostDeleting?<Loader/>:
                <img
                  src={"/assets/icons/delete.svg"}
                  alt="delete"
                  width={24}
                  height={24}
                />
              }
              </Button>
            </div>
          </div>

         

          <div className="flex flex-col flex-1 w-full small-medium lg:base-regular">
            <p>{post?.caption}</p>
            <ul className="flex gap-1 mt-2">
              {post?.tags.map((tag: string, index: string) => (
                <li
                  key={`${tag}${index}`}
                  className="text-light-3 small-regular">
                  #{tag}
                </li>
              ))}
            </ul>
            <hr className="border w-full my-5 border-dark-4/80" />


           <div className="mt-4 flex flex-1 flex-col justify-between">
            
            <div className="flex flex-col max-h-[130px] gap-3 overflow-scroll custom-scrollbar">

           

            {Comments?.map((x:Models.Document)=> {
              return <div key={x.$id} className="flex flex-col md:flex-row lg:gap-4 items-start    justify-between p-3 ">
              <div className="flex items-center   gap-3">
                {/* Profile Picture and Name */}
                <Link to={`/profile/${x?.creator.$id}`} className="flex items-center gap-2">
                  <img
                    className="rounded-full w-10 h-10 border-2 border-blue-500 shadow-md"
                    src={x?.creator.imageurl || "/assets/icons/profile-placeholder.svg"}
                    alt="creator"
                  />
                </Link>
            
                <div className="w-max ">
                  <h3 className="text-sm text-[#7878A3]  font-semibold">{x?.creator.name}</h3>
                  <h4 className="text-xs text-[#A0A0B2]  ">{multiFormatDateString(x.$createdAt)}</h4>
                </div>
              </div>
            
              {/* Comment Content */}
              <div className="mt-2 ">
                <p className="text-base text-[#A0A0B2] text-[16px]  font-[500] tracking-wide">{x?.content}</p>
              </div>
            </div>
            
            })}
             </div>

             <div className="mt-14">

                 <form  onSubmit={handleComment} className=" relative flex items-center gap-3 lg:mt-[10px]" action="">
              <img src={user.imageurl} className="w-[32px] h-[32px] rounded-full" alt="" />
              <input id="inputCooment" placeholder="Write Your Comment..." onChange={(e)=>setComment(e.target.value)} type="text" className="w-[100%] placeholder:text-[#5C5C7B] placeholder:text-[16px] bg-[#101012] rounded-[10px] p-2 px-9" />
              <button type="submit"  className="absolute top-[50%] translate-y-[-50%] right-3">
              <img   src={"/assets/icons/send.svg"} alt="" />

              </button>
             
               </form>


            </div>



           </div>
           

          </div>

          <div className="w-full">
            {post?<> <PostStats post={post} id={user.id} /></>:''}
           
          </div>
        </div>
      </div>
    )}
        <div className="w-full max-w-5xl">
        <hr className="border w-full border-dark-4/80" />

        <h3 className="body-bold md:h3-bold w-full my-10">
          More Related Posts
        </h3>
        {isuserpostsLoading || !userposts ? (
            <Loader />
            ) : userPosts && userPosts.length > 0 ? (
            <GridPostList posts={userPosts} />
            ) : (
            <p className="text-light-3 small-regular">No related posts found.</p>
            )}
      </div>

      
    </div>
  )
}

export default PostDetails
