import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { crateComment, CreateNewAccount, createPost, deletePost, getAllUsers, getComments, getCurrentAccount, getDeleteSavePost, getLikePosts, getPostById, getRecentPosts, getSavePost, getUserById, getUserPosts, getUsers, InfinitePosts, logOutAccount, searchPost, sigNInAccount, updatePost, updateUser } from "../appwrite/api";
import { INewPost, INewUser, IUpdatePost, IUpdateUser } from "../types/types";



export function useCreateNewAccount(){
    return  useMutation({
        mutationFn:(user:INewUser)=> CreateNewAccount(user)
    })
}

export function useSigNInAccount(){
    return  useMutation({
        mutationFn:(user:{email:string,password:string})=> sigNInAccount(user)
    })
}

export function useLogOut(){
    return useMutation({
        mutationFn:logOutAccount
    })
}

export function usegetCurrentAccount(){
    return useQuery({
        queryKey:['getCurrentUser'],
        queryFn:getCurrentAccount
    })
}

export function useGetRecentPosts(){
    return useQuery({
        queryKey:['getRecentPosts'],
        queryFn:getRecentPosts
    })
}


export function usegetLikePosts(){
    let query=useQueryClient()
    return useMutation({
        mutationFn:({id,likeArray}:{id:string,likeArray:string[]})=>getLikePosts(id,likeArray),
        onSuccess:(data)=>{
            console.log(data,'dd');
            
            
            
            
            query.invalidateQueries({

                queryKey:['getPostById',data?.$id],

            })
            query.invalidateQueries({

                queryKey:['getCurrentUser'],

            })
            query.invalidateQueries({

                queryKey:['get_infinte_posts'],

            })
            query.invalidateQueries({

                queryKey:['getRecentPosts'],

            })
        }
    })
}

export function usegetSavePost(){
    let query =useQueryClient()
    return useMutation({
        mutationFn:({postId,userId}:{postId:string,userId:string})=>getSavePost(postId,userId),
        onSuccess:(data)=>{
            
            
            
            query.invalidateQueries({

                queryKey:['getPostById',data?.$id],

            })
            query.invalidateQueries({

                queryKey:['getCurrentUser'],

            })
            query.invalidateQueries({

                queryKey:['get_infinte_posts'],

            })
            query.invalidateQueries({

                queryKey:['getRecentPosts'],

            })
        }
    })
}

export function usegetDeleteSavePost(){
    let query=useQueryClient()

    return useMutation({
        mutationFn:(recordId:string)=>getDeleteSavePost(recordId),
        onSuccess:()=>{
            
            
            
            
            query.invalidateQueries({

                queryKey:['getCurrentUser'],

            })
            query.invalidateQueries({

                queryKey:['get_infinte_posts'],

            })
            query.invalidateQueries({

                queryKey:['getRecentPosts'],

            })
        }
    })
}

export function usegetUsers (){
    return useQuery({
        queryKey:['getUsers'],
        queryFn:getUsers
    })
}
export function usecreatePost(){
    let query=useQueryClient()
    return useMutation({
        mutationFn:(post:INewPost)=>createPost(post)
        ,onSuccess:()=>{
            query.invalidateQueries({
                queryKey:['getRecentPosts']
            })
        }
    })
}
export function usegetPostById(id:string){
   
    return useQuery({
        queryKey:['getPostById',id],
        queryFn:()=>getPostById(id),
        enabled:!!id
        
    })
}

export function useUpdatePost(){
    let query=useQueryClient()
    return useMutation({
        mutationFn:(post:IUpdatePost)=>updatePost(post),
        onSuccess:(data)=>{
            
            query.invalidateQueries({

              
                

                queryKey:['getPostById',data?.$id],

            })
            query.invalidateQueries({

                queryKey:['getRecentPosts'],

            })
        }
    })
}
export function usegetUserPosts(userId:string){
    return useQuery({
        queryKey:['getUserPosts',userId],
        queryFn:()=>getUserPosts(userId),
        enabled:!!userId
    })
}
export  function usedeletePost() {
    let query=useQueryClient()
    return useMutation({
        mutationFn:({postId, imageId}:{postId:string, imageId: string})=>deletePost(postId, imageId),
        onSuccess:()=>{
            query.invalidateQueries({
                queryKey:['getRecentPosts']
            })
            query.invalidateQueries({
                queryKey:['usegetPostById']
            })
            query.invalidateQueries({
                queryKey:['getUserPosts']
            })
            query.invalidateQueries({
                queryKey:['getCurrentUser']
            })
            

        }
    })
    
}
// comments 
export  function useCrateComment() {

    return useMutation({
        mutationFn:({content,userId,postId ,parent}:{content:string,userId:string,postId:string,parent?:string|null})=>crateComment({content,userId,postId ,parent}),
        
    })

    
}
export function useGetComments(postId:string){
    return useQuery({
        queryKey:['getComments',postId],
        queryFn:()=>getComments(postId)
        ,enabled:!!postId
    })
}
// user 
export function usegetUserById(userid:string){
    return useQuery({
        queryKey:['getUserById',userid],
        queryFn:()=>getUserById(userid)
        ,enabled:!!userid
    })
}
export function useupdateUser(){
    let query =useQueryClient()
    return useMutation({
        mutationFn:(user:IUpdateUser)=>updateUser(user),
        onSuccess:(data)=>{
            query.invalidateQueries({
                queryKey:['getCurrentUser']
            })
            query.invalidateQueries({
                queryKey:['getUserPosts',data?.$id]
            })
    }
           
    })
}
export function usegetAllUsers(){
    return useQuery({
        queryKey:['getAllUsers'],
        queryFn:getAllUsers,

    })
}
export function useGetInfinitePosts(){
    return useInfiniteQuery({
        queryKey:['get_infinte_posts'],
        queryFn:InfinitePosts ,
        getNextPageParam:(lastpage:any)=>{
            if(lastpage && lastpage.documents.length===0){
                return null
            }
            const lastId=lastpage.documents[lastpage.documents.length-1].$id 

            return lastId

        },
        initialPageParam:null
    
    })
}
export function useSearchPost(searchTerm:string){
    console.log('gfdgdf');
    
    return useQuery({
        queryKey:['searchPosts', searchTerm],
        queryFn:()=>searchPost(searchTerm),
        enabled:!!searchTerm,
        staleTime:500000000000000
       
    })
}