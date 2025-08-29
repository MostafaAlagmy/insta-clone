import Loader from "@/components/shared/Loader"
import PostCard from "@/components/shared/PostCard"
import UserCard from "@/components/shared/UserCard"
import { useGetInfinitePosts, usegetUsers } from "@/lib/rect-query/queriesAndMutation"
import { Models } from "appwrite"
import { useEffect } from "react"

const Home = () => {
 




  const {data:creators,isPending:iscreatorsloading}=usegetUsers()
   let {data:posts,hasNextPage,fetchNextPage,isError}=useGetInfinitePosts()
   console.log(posts);
   

   useEffect(() => {
           if (hasNextPage ) {
             fetchNextPage();
             
           }
         }, [posts]);

  if(isError){
    return <div>there is an problem please reload page</div>
  }

  return (
    <div className="flex flex-1">

      <div className="home-container">

        <div className="home-posts">

        <h2 className="h3-bold md:h2-bold text-left w-full">Home Feed</h2>
        {!posts ?
        <><Loader/> </>:
        <>
        <ul className="flex flex-col flex-1 gap-9 w-full ">

          {posts?.pages.map((item:any)=>

          item.documents.map((post:Models.Document)=>{

         
         
    return      <li key={post.$id} className="flex justify-center w-full">
            <PostCard post={post}/>
          </li>
           })
          
          )}
          {
        hasNextPage?<>
        <div   className="mt-10 mx-auto">
          <Loader />
        </div>
        </>:''
        
      }


        </ul>
        </>
        }

        </div>

      </div>

      <div className="home-creators">
        <h3 className="h3-bold text-light-1">Top Creators</h3>
        {iscreatorsloading && !creators ? (
          <Loader />
        ) : (
          <ul className="grid 2xl:grid-cols-2 gap-6">
            {creators?.documents.map((creator) => (
              <li key={creator?.$id}>
                <UserCard user={creator} />
              </li>
            ))}
          </ul>
        )}
      </div>

      
        
      
    </div>
  )
}

export default Home
