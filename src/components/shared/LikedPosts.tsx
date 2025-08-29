import GridPostList from "./GridPostList";

import { Models } from "appwrite";


const LikedPosts = ({likes}:{likes?:Models.Document[]}) => {
 

    

  return (
    <>

       


      {likes && likes.length === 0 && (
        <p className="text-light-4">No liked posts</p>
      )}
      
        {likes ? <GridPostList posts={likes} showStats={false} />:''}
      
    </>
  );
};

export default LikedPosts;
