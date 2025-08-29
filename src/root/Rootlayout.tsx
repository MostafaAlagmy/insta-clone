import LestSideBar from "@/components/shared/LestSideBar"
import TopSideBar from "@/components/shared/TopSideBar"
import BottomSideBar from "@/components/shared/BottomSideBar"
import { Outlet } from "react-router-dom"

const Rootlayout = () => {
  return (
    <div className="md:flex h-screen  flex-1">
       <TopSideBar/>
       <LestSideBar/>
       <section className="flex-1 h-full  flex">
      <Outlet></Outlet>

       </section>
       
       <BottomSideBar/> 
      
    </div>
  )
}

export default Rootlayout
