import { Models } from "appwrite"
import { Link } from "react-router-dom";
import PostStats from "./PostStats";
import { useUserContext } from "@/context/Context";

type GridPostListProps = {

    posts: Models.Document[];
    showUser?: boolean;
    showStats?: boolean;
  };
const GridPostList = ({
    posts,
    showUser = true,
    showStats = true,

}:GridPostListProps) => {
    const {user}=useUserContext()
    console.log(posts,'posts');
    posts=posts.filter((x:Models.Document)=> x.$id)
    
  return (
    <ul className="grid-container">
      

    {posts?.map((post:Models.Document) => (
      <li key={post.$id} className="relative min-w-80 h-80">
        <Link to={`/posts/${post.$id}`} className="grid-post_link">
          <img
            src={post.image}
            alt="post"
            className="h-full max-w-full w-full object-cover"
          />
        </Link>

        <div className="grid-post_user">
          {showUser && (
            <div className="flex items-center justify-start gap-2 flex-1">
              <img
                src={
                  post.creator.imageurl ||
                  "/assets/icons/profile-placeholder.svg"
                }
                alt="creator"
                className="w-8 h-8 rounded-full"
              />
              <p className="line-clamp-1">{post.creator.name}</p>
            </div>
          )}
          {showStats && <PostStats post={post} id={user.id} />}
        </div>
      </li>
    ))}
    
  
  </ul>
  )
}

export default GridPostList