
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './root/pages/Home'
import Register from './auth/pages/Register'
import Login from './auth/pages/Login'
import Authlayout from './auth/Authlayout'
import Rootlayout from './root/Rootlayout'
import CreatePost from './root/pages/CreatePost'
import UpdatePost from './root/pages/UpdatePost'
import PostDetails from './root/pages/PostDetails'
import Profile from './root/pages/Profile'
import LikedPosts from './components/shared/LikedPosts'
import UpdateProfile from './root/pages/UpdateProfile'
import Saved from './root/pages/Saved'
import AllUsers from './root/pages/AllUsers'
import Explore from './root/pages/Explore'

function App() {
 

  return (
    <>
    <div className="flex h-screen ">
      <Routes>

       

        <Route element={<Rootlayout/>}>

            <Route index element={<Home/>} />
            
            <Route path='create-post' element={<CreatePost/>}/>
            <Route path='saved' element={<Saved/>}/>
            <Route path='all-users' element={<AllUsers/>}/>
            <Route path='explore' element={<Explore/>}/>
            
            <Route path='/posts/:id' element={<PostDetails/>}/>

            <Route path='/profile/:id' element={<Profile/>}>
            <Route path="liked-posts" element={<LikedPosts />} />
            </Route>


            <Route path='/update-post/:id' element={<UpdatePost/>}/>
            <Route path='/update-profile/:id' element={<UpdateProfile/>}/>



        </Route>

        <Route element={<Authlayout/>}>

              <Route path='register' element={<Register/>}/>


              <Route path='login' element={<Login/>}/>

        </Route>

       


      </Routes>
    </div>
     
    </>
  )
}

export default App
