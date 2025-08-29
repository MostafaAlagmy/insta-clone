import {  ID, Query } from "appwrite";

import { account, avatars, databases, projectConfig, storage } from "./config";
import { INewPost, INewUser, IUpdatePost, IUpdateUser } from "../types/types";

export async function CreateNewAccount(user:INewUser) {
    try{
        

        let newAccount =await account.create(
            ID.unique(),
            user.email,
          user.password,
           user.name,
        )
        if(!newAccount) throw Error
        let avater= avatars.getInitials(newAccount.name)
        let newUser =await saveAccountInDB({
            accountid:newAccount.$id,
            name:newAccount.name,
            email:newAccount.email,
            username:user.username,
            imageurl:avater,
            
        })
        if(!newUser) throw Error
        return newUser


    }catch(error){
        console.log(error);
        
    }
    
}


async function saveAccountInDB(user:{
    accountid:string,
    name:string,
    email:string,
    username:string,
    imageurl:URL |string,

}) {
    try{
        let newUser=await databases.createDocument(
            projectConfig.databasid,
            projectConfig.usersid,
            ID.unique(),
            user
    
        )
        if(!newUser) throw Error
        return newUser

    }catch(error){
        console.log(error);
        
    }

   

    
}


export async function sigNInAccount(user:{email:string,password:string}) {
    try{

        let userAuth =await account.createEmailPasswordSession(
            user.email,
            user.password
        )
        if(!userAuth)throw Error
        return userAuth
        
    }catch(error)
    {
        console.log(error);
        
    }
    

}

async function getAccount() {
    try{
        let x=await account.get()
        if(!x) throw Error 
        return x
        
    }catch(error){
        console.log(error);
        
    }
    
}

export async function getCurrentAccount() {
    try
    {
        let user=await getAccount()
        if(!user) throw Error
        let currentUser=await databases.listDocuments(
            projectConfig.databasid,
            projectConfig.usersid,
            [Query.equal('accountid',user.$id)]
        )
        if(!currentUser) throw Error 
        return currentUser.documents[0]

    }
    catch(error){
        console.log(error);
        
    }

    
}

export async function logOutAccount(){
    try{
        let session=await account.deleteSession("current")

        return session

    }
    catch(error){
        console.log(error);
        
    }
}

export async function getRecentPosts(){
    try{

        let posts=await databases.listDocuments(
            projectConfig.databasid,
            projectConfig.postsid,
            [Query.orderDesc('$createdAt'),Query.limit(5)]
        )
        if(!posts) throw Error
        return posts

    }
    catch(error){
        console.log(error);
        
    }
}

// posts 

export async function getLikePosts(id:string,likeArray:string[]){
    try{
        let x=await databases.updateDocument(
            projectConfig.databasid,
            projectConfig.postsid,
            id,
            {
                Likes:likeArray
            }

        )
        if(!x) throw Error
        console.log(x);
        
        return x

    }
    catch(error){
        console.log(error);
        
    }


}
export async function getSavePost(postId:string,userId:string){
    try{
        let x=await databases.createDocument(
            projectConfig.databasid,
            projectConfig.savesid,
            ID.unique(),
            {
                user:userId,
                post:postId
            }
        )
        if(!x) throw Error
        console.log(x);
        
        return x

    }
    catch(error){
        console.log(error);
        
    }
}
export async function getDeleteSavePost(recordId:string){
    try{
        let x=await databases.deleteDocument(
            projectConfig.databasid,
            projectConfig.savesid,
           recordId
        )
        if(!x) throw Error
        console.log(x);
        
        return x

    }
    catch(error){
        console.log(error);
        
    }
}

// users 

export async function getUsers(){
    try {
        let x=await databases.listDocuments(
            projectConfig.databasid,
            projectConfig.usersid,
            [Query.orderDesc('$createdAt'),Query.limit(6)]

        )
        if(!x) throw Error
        return x

    }
    catch(error) {
        console.log(error);
        
    }
}

// posts 

export async function createPost(post:INewPost){
    try
    {
        let uploadedfile=await uploadFile(post.file[0])
        if(!uploadedfile ) throw Error 
        let fileUrl= getViewFile(uploadedfile.$id)
        if(!fileUrl){
            deleteFile(uploadedfile.$id)
            throw Error
        }

        const tags = post.tags?.replace(/ /g, "").split(",") || [];
        let newPost=await databases.createDocument(
            projectConfig.databasid,
            projectConfig.postsid,
            ID.unique(),
            {
                creator:post.userId,
                caption: post.caption,
                image: fileUrl,
                imageid: uploadedfile.$id,
                location: post.location,
                tags: tags,
            }
        )
        if(!newPost){
            deleteFile(uploadedfile.$id)
            throw Error
        }
        return newPost


    }
    catch(error){
        console.log(error);
        
    }

}
 async function uploadFile(file:File){
    try{
        let x=await storage.createFile(
            projectConfig.storageid,
            ID.unique(),
            file

        )
        if(!x) throw Error
        return x

    }catch(error){
        console.log(error);
        
    }
}
 export function getViewFile(fileId: string) {
  return `${projectConfig.url}/storage/buckets/${projectConfig.storageid}/files/${fileId}/view?project=${projectConfig.projectId}`;
}


 async function deleteFile(fileId:string){
    try {
        await storage.deleteFile(projectConfig.storageid, fileId);
    
        return { status: "ok" };
      } catch (error) {
        console.log(error);
      }
}

export async function getPostById(postid:string){
    try {

        let post =await databases.getDocument(
            projectConfig.databasid,
            projectConfig.postsid,
            postid
        )
        if(!post)throw Error
        console.log(post);
        
        return post


    }catch(error){
        console.log(error);
        
    }
   

}

export async function updatePost(post:IUpdatePost){

    let Image ={
        image:post.imageUrl,
        imageId:post.imageId
    }
    try {
        if(post.file.length>0){
            let uploadedfile=await uploadFile(post.file[0])
            if(!uploadedfile ) throw Error 
            let fileUrl= getViewFile(uploadedfile.$id)
            if(!fileUrl){
                deleteFile(uploadedfile.$id)
                throw Error
            }
            Image={...Image, image:new URL(fileUrl),imageId:uploadedfile.$id}

        }
        const tags = post.tags?.replace(/ /g, "").split(",") || [];

    let updatedPost= await databases.updateDocument(
      projectConfig.databasid,
      projectConfig.postsid,
      post.postId,
      {
        
        caption: post.caption,
        image: Image.image,
        imageid: Image.imageId,
        location: post.location,
        tags: tags,
      }
    )
      if (!updatedPost) {
        if(post.file.length>0){
          await deleteFile(Image.imageId);
        throw Error;
  
        }
        
      }
      console.log('safd');
      if(updatedPost){
        await deleteFile(post.imageId);
  
      }
      
      
      
  
      return updatedPost

       


    }catch(error){
        console.log(error);
        
    }


}

export async function  getUserPosts(userId:string){
    try {

        let posts=await databases.listDocuments(
            projectConfig.databasid,
            projectConfig.postsid,
            [Query.equal('creator',userId),Query.orderDesc("$createdAt")]
        )
        if(!posts) throw Error 

        return posts

    }catch(error){
        console.log(error);
        
    }

}

export async function deletePost(postId:string, imageId: string){
    try {
        let x=await databases.deleteDocument(
            projectConfig.databasid,
            projectConfig.postsid,
            postId
        )

        if(!x) throw Error

        await deleteFile(imageId)

        return {statusL:'ok'}

    }catch(error) {
        console.log(error);
        
    }
}

// comment 

export async function crateComment({content,userId,postId ,parent}:{content:string,userId:string,postId:string,parent?:string|null}) {
  
    try {
      let x=await databases.createDocument(
        projectConfig.databasid,
        projectConfig.commentid,
        ID.unique(),
        {
          content:content,
          postId:postId,
          creator:userId,
          parent:parent
  
  
  
        }
  
      )
      if(!x) throw Error 
      console.log('nice work');
      
      return x
    }catch(error){
      console.log(error);
      
    }
    
  }
  export async function getComments(postId:string) {  
    console.log(postId);
    
    try {
      let x=await databases.listDocuments(
        projectConfig.databasid,
        projectConfig.commentid,
        [Query.limit(20),Query.orderDesc('$updatedAt'),Query.equal('postId',postId)]
      )
      if(!x) throw Error
      console.log(x.documents);
       
      return x.documents
  
    }catch(error){
      console.log(error);
      
    }
   
    
  }

  // user
  export async function getUserById(userid:string){
    try {
        let user =await databases.getDocument(
            projectConfig.databasid,
            projectConfig.usersid,
            userid
        )
        if(!user)throw Error
        console.log(user);
        
        return user

    }catch(error){
        console.log(error);
        
    }

  }

  export async function updateUser(user:IUpdateUser){

    let Image ={
        image:user.imageurl,
        imageId:user.imageid
    }
    try {
        if(user.file.length>0){
            let uploadedfile=await uploadFile(user.file[0])
            if(!uploadedfile ) throw Error 
            let fileUrl= getViewFile(uploadedfile.$id)
            if(!fileUrl){
                deleteFile(uploadedfile.$id)
                throw Error
            }
            Image={...Image, image:new URL(fileUrl),imageId:uploadedfile.$id}

        }
       

    let updatedUser= await databases.updateDocument(
      projectConfig.databasid,
      projectConfig.usersid,
      user.userId,
      {
        
        name: user.name,
        bio: user.bio,
        imageurl: Image.image,
        imageid: Image.imageId,
      }
    )
      if (!updatedUser) {
        if(user.file.length>0){
          await deleteFile(Image.imageId);
        throw Error;
  
        }
        
      }
      console.log('safd');
      if(updatedUser){
        await deleteFile(user.imageid);
  
      }
      
      
      
  
      return updatedUser

       


    }catch(error){
        console.log(error);
        
    }


}

export async function getAllUsers(){
    try {
        let users=await databases.listDocuments(
            projectConfig.databasid,
            projectConfig.usersid,
            [Query.limit(20),Query.orderDesc('$createdAt')]
        )
        if(!users) throw Error
        return users


    }catch(error){
        console.log(error);
        
    }
}
// explore 
export async function InfinitePosts({ pageParam }: { pageParam: number }) {
    // تحضير الاستعلامات الأساسية
    let queries: any[] = [Query.limit(3), Query.orderDesc('$createdAt')];

    // إضافة cursorAfter إذا كان هناك pageParam
    if (pageParam) {
        queries.push(Query.cursorAfter(pageParam.toString()));
    }

    try {
        // استدعاء قاعدة البيانات للحصول على الوثائق
        let posts = await databases.listDocuments(
            projectConfig.databasid,
            projectConfig.postsid,
            queries
        );

        // التحقق من وجود البيانات
        if (!posts || !posts.documents) {
            throw new Error("No posts found");
        }

        // إرجاع البيانات بنجاح
        return posts;

    } catch (error) {
        // طباعة الخطأ وإرجاع قيمة فارغة أو null لتفادي توقف التطبيق
        console.error("Error fetching posts:", error);
        return { documents: [] };  // إرجاع بيانات فارغة في حالة حدوث خطأ
    }
}
export async function searchPost(searchTerm:string) {
    console.log(searchTerm);
    
    try
    {
      let x= await databases.listDocuments(
        projectConfig.databasid,
        projectConfig.postsid,
      [Query.search('caption',searchTerm)]
      )
      if(!x) throw new Error('error')
      console.log(x);
        
      return x
  
    }catch(error){
      console.log(error,'fdsdfsd');
      
      
    }
    
  }




