import React, { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Authcontext } from './AuthContext';


const PrivateAuth = ({children}) => {
    const {user} = use(Authcontext)
    const locaton = useLocation(Authcontext)
    console.log(locaton);
  
    if(user && user?.email){
            return children
    }
    
    return   <Navigate state={locaton.pathname} to='/log'></Navigate>
    

  
};

export default PrivateAuth;