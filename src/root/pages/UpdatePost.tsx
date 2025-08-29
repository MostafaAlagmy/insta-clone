import Loader from "@/components/shared/Loader";
import PostForm from "@/components/shared/PostForm";
import { usegetPostById } from "@/lib/rect-query/queriesAndMutation";
import { useParams } from "react-router-dom";

const UpdatePost = () => {
    let{id}=useParams()
    console.log(id);

    let {data:post,isPending:isLoading}=usegetPostById(id ||'')
    console.log(post?.caption,'pooooooooost');

    if (isLoading)
        return (
          <div className="flex-center w-full h-full">
            <Loader />
          </div>
        );
    
    
  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-5xl flex-start gap-3 justify-start w-full">
          <img
            src="/assets/icons/add-post.svg"
            width={36}
            height={36}
            alt="add"
          />
          <h2 className="h3-bold md:h2-bold text-left w-full">Update Post</h2>
        </div>

        {isLoading ? <Loader /> : <PostForm action="update" post={post} />}
      </div>
    </div>
  );
};

export default UpdatePost;
