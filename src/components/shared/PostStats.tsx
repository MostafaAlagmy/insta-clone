import { usegetCurrentAccount, usegetDeleteSavePost, usegetLikePosts, usegetSavePost } from "@/lib/rect-query/queriesAndMutation"
import { Models } from "appwrite"
import { useEffect, useState } from "react"

type propsTaatus={
    post:Models.Document,
    id:string
}

const PostStats = ({post,id}:propsTaatus) => {

    let likesList=post?.Likes?.map((user:Models.Document)=>user.$id )

     let[likes,setLikes]=useState<string[]>(likesList?likesList:2)
   

    let[saves,setSaves]=useState(false)

    let {data:currentUser}= usegetCurrentAccount()

   

    console.log(currentUser);
    
    const savedPost=currentUser?.saves.find(
        (save:Models.Document)=> save.post?.$id === post.$id
      )
    
        useEffect(()=>{
            if(savedPost){

            
            setSaves(!!savedPost)

            }
        },[post.$id,currentUser])


    //Queries

    let {mutateAsync:likesposts}=usegetLikePosts()

    let {mutateAsync:savePosts}=usegetSavePost()

    let {mutateAsync:deleteSavePost}=usegetDeleteSavePost()

    function checkIsLiked(likes:string[], id:string){
        return likes && Array.isArray(likes) && likes?.includes(id)

    }
    function handleLikePost(e:React.MouseEvent){
        e.stopPropagation()
        let newlikes=[...likes]
        if(newlikes.includes(id)){
            newlikes=newlikes.filter((Id)=> Id!==id)
            console.log(id,'no');
            
        }else{
            newlikes.push(id)
                        console.log(id,'yes');

        }
        setLikes(newlikes)
        likesposts({ id:post.$id,likeArray:newlikes})
        


    }

    function handleSavePost(e:React.MouseEvent){
        e.stopPropagation()
        console.log(saves,savedPost);
        if(savedPost){
            setSaves(false)
           
            
            return deleteSavePost(savedPost.$id)

        }
        setSaves(true)
    savePosts({postId:post?.$id,userId:id})
        

        
        
    }

  return (
    <div
    className={`flex justify-between items-center z-20 w-full`}>
    <div className="flex gap-2 mr-5">
      <img
        src={`${
          checkIsLiked(likes, id)
            ? "/assets/icons/liked.svg"
            : "/assets/icons/like.svg"
        }`}
        alt="like"
        width={20}
        height={20}
        onClick={(e) => handleLikePost(e)}
        className="cursor-pointer"
      />
      <p className="small-medium lg:base-medium">{likes.length}</p>
    </div>

    <div className="flex gap-2">
      <img
        src={saves ? "/assets/icons/saved.svg" : "/assets/icons/save.svg"}
        alt="share"
        width={20}
        height={20}
        className="cursor-pointer"
        onClick={(e) => handleSavePost(e)}
      />
    </div>
  </div>
  )
}

export default PostStats