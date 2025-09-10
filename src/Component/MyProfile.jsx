import React, { use } from 'react';
import { Authcontext } from '../Auth/AuthContext';
import { NavLink } from 'react-router';

const MyProfile = () => {
    const {user} = use(Authcontext)
    return (
        <div className='flex justify-center items-center mt-10'>
            <div className='w-96 p-5 space-y-3 h-96 bg-base-100 shadow-2xl'>
                 <img  className="w-36 h-36 mx-auto  "
          src={user.photoURL}  />
          <h1 className='text-2xl'> Username : {user.displayName} </h1>
          <h1 className='text-xl'> Email : {user.email}</h1>
                <NavLink to='/'>
             <button className='btn bg-blue-900 text-white w-full '>Back Home</button>

                </NavLink>
            </div>
        </div>
    );
};

export default MyProfile;