import { Outlet } from "react-router-dom"

const Authlayout = () => {
  return (
    <div className="flex flex-1 h-screen ">
       <section className="flex flex-1 items-center justify-center">
        <Outlet>

        </Outlet>
       </section>
       <img
            src="/assets/images/side-img.svg"
            alt="logo"
            className="hidden xl:block h-screen w-1/2 object-cover bg-no-repeat"
          />
      
    </div>
  )
}

export default Authlayout
