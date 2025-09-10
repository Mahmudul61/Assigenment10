import React, { use } from 'react';
import icon from '../images/recipi Icon.png'
import { NavLink } from 'react-router';
import { Authcontext } from '../Auth/AuthContext';
import Swal from 'sweetalert2';
import ToogleButton from '../ToogleButton';
const Navbar = () => {
  const {user , logOutUser} = use(Authcontext)
    const link = <>
        <NavLink to='/'><li className='mr-10 text-lg  hover:text-red-500 hover:underline  ' >Home</li></NavLink>
        {/* <NavLink to='all'><li className='mr-10 text-lg hover:text-red-500 hover:underline ' >All Recipes</li></NavLink> */}
        <NavLink to='recipies'><li className='mr-10 text-lg hover:text-red-500 hover:underline ' >All Recipes</li></NavLink>
        <NavLink to='addrecipes'><li className='mr-10 text-lg hover:text-red-500 hover:underline '  >Add Recipe</li></NavLink>
        <NavLink to='myrecipes'><li className='mr-10 text-lg  hover:text-red-500 hover:underline'  >My Recipes</li></NavLink>




    </>

    const handelLogout = () =>{
      logOutUser().then(res =>{
        console.log(res);
        Swal.fire({
  title: "Log out success",
  icon: "success",
  draggable: true
});
        
      })
      .catch(error =>{
        console.log(error);
        
      })
    }

    return (
        <div>
           <div className=''>
               <div className="navbar   shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul 
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-black">
      {
        link
      }
      </ul>
    </div>
  <div className='flex justify-center item gap-3' >
      <img className='w-10 rounded-full ' src={icon} alt="" />
    <a className=" text-2xl font-bold hidden md:block "> <span className='text-cyan-500 '> Recipe</span> <span className='text-yellow-400'>Book </span></a>
  </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 ">
    {
        link
    }
    </ul>
  </div>
  <div className="navbar-end flex justify-center items-center gap-3 ">
    {
      user? <div className='flex justify-center items-center gap-4'>
        <div >
  {/* <div className="w-10 rounded-full">
    <img src={`${user? user.photoURL : ''}`} alt="" />
  </div> */}
   {user?.photoURL && (
        <NavLink to='profile'>
          <img  className="w-16 h-16  rounded-full"
          src={user.photoURL}
          
         
        />
        </NavLink>
      )}
</div>
  <button onClick={handelLogout} className="btn rounded-2xl bg-gray-700 text-white  hover:bg-blue-300 hover:text-black hover:rounded-2xl  ">Log Out</button>

      </div> : <div className="navbar-end flex justify-center items-center gap-3 ">
         <NavLink to='Reg'>
      <a className="btn rounded-2xl bg-gray-700 text-white  hover:bg-blue-300 hover:text-black hover:rounded-2xl  ">Registation</a>
  </NavLink>
   <NavLink to='log'>
     <a className="btn  bg-gray-700 text-white  hover:bg-blue-300 hover:text-black hover:rounded-2xl rounded-2xl ">Login</a>
   </NavLink>
      
      </div>
    }
 
<ToogleButton></ToogleButton>
  </div>

</div>
         </div>
          
        </div>
    );
};

export default Navbar;