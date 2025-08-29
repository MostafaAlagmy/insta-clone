import { sidebarLinks } from "@/constants/Constants"
import { useUserContext } from "@/context/Context"
import { useLogOut } from "@/lib/rect-query/queriesAndMutation"
import { INavLink } from "@/lib/types/types"
import { useEffect } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import Loader from "./Loader"


const LestSideBar = () => {

    let {pathname} =useLocation()

    const{mutateAsync:logout,isSuccess}=useLogOut()


    let{user}=useUserContext()

    let navigate=useNavigate()

    useEffect(()=>{
        if(isSuccess){
            localStorage.removeItem('data')

            navigate('/login')

        }
    },[isSuccess])



  return (<>
    {!user?<><div className="leftsidebar">
        <Loader/>
        </div></>:<>
    <nav className="leftsidebar" >


        <div className="flex flex-col gap-11">

            <Link to="/" className="flex gap-3 items-center">
            <img
                src="/assets/images/logo.svg"
                alt="logo"
                width={170}
                height={36}
            />
            </Link>

            <div className="flex flex-col gap-y-6">

            

            <Link to={`/profile/${user.id}`}>


            

                <div className="flex gap-3 items-center">

                    <img
                        src={user.imageurl || "/assets/icons/profile-placeholder.svg"}
                        alt="profile"
                        className="h-12 w-12 rounded-full"
                   />

                  <div className="flex flex-col">
                       <p className="body-bold">{user.name}</p>
                       <p className="small-regular text-light-3">@{user.username}</p>
                         </div>

                </div>

            </Link>
            <ul>
                {sidebarLinks.map((link:INavLink)=>{
                    let isActive=pathname===link.route
                    return <li
                    key={link.label}
                    className={`leftsidebar-link group mb-5 ${
                        isActive && "bg-primary-500"
                      }`}>
                
                        <NavLink
                          className="flex gap-4 items-center p-4"
                          to={`${link.route}`}  > 
                            <img
                                 src={link.imgURL}
                                    alt={link.label}
                                    className={`group-hover:invert-white ${
                                    isActive && "invert-white"
                                    }`}/>
                            {link.label}
                            




                        </NavLink>



                        
                    </li>
                })}
            </ul>

            </div>



        </div>

        <button onClick={()=>logout()} >

                    <div className="flex ml-3  gap-5">
                       
                        <img src="/assets/icons/logout.svg" alt="" />

                        <h3>Logout</h3>

                    </div>

                </button>
        
      
    </nav >
    </>}
    </>
  )
}

export default LestSideBar
