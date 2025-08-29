import { useUserContext } from "@/context/Context"
import { useLogOut } from "@/lib/rect-query/queriesAndMutation"
import { useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"


const TopSideBar = () => {

    // Queries

    const{mutateAsync:logout,isSuccess}=useLogOut()

    // get user data from context

    let{user}=useUserContext()


    
    let navigate=useNavigate()

    useEffect(()=>{
        if(isSuccess){
            localStorage.removeItem('data')

            navigate('/login')

        }
    },[isSuccess])
  return (
    <section className="topbar"> 
        
        <div className="flex justify-between py-4 px-5">

            <Link to='/'>
                 
                 <img 
                 src="/assets/images/logo.svg" 
                 width={130}
                 height={325}
                alt="logo" />


            </Link>

            <div className="flex gap-8">

                <button onClick={()=>logout()} >
                    <img src="/assets/icons/logout.svg" alt="" />
                

                

                </button>

                <Link to={`/profile/${user.id}`}>

                  <img
                   src={`${user.imageurl || '/assets/icons/profile-placeholder.svg' } `}
                   alt="profile"
                   className="h-8 w-8 rounded-full"
                   />

                </Link>

               


            </div>



        </div>
       
        
        </section>
  )
}

export default TopSideBar