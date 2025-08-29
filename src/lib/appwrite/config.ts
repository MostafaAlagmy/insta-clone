import { Client, Account, Databases, Storage, Avatars } from "appwrite";

export let projectConfig={
    projectId:'67389082002b6fbfe9ba',
    url:'https://cloud.appwrite.io/v1',
    storageid:'673a7aa3000b524f3231',
    databasid:'673a7add002858e09e10',
    postsid:'673a7b2d00040955bd15',
    usersid:'673a7bb70030cdfac3d1',
    savesid:'673a7bd00007213e62bf',
    commentid:'674c7eb6002185ae3717'
}

export let client =new  Client()

client.setEndpoint(projectConfig.url).setProject(projectConfig.projectId)


export let account = new Account(client)

export let databases = new Databases(client)

export let storage = new Storage(client)

export let avatars =new  Avatars(client)


