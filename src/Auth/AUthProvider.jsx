import React, { useEffect, useState } from 'react';
import { Authcontext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/Firebase.init';

const AUthProvider = ({children}) => {
    const [user , setUser] = useState(null)
   

const provider = new GoogleAuthProvider();
const googlesignIn = () =>{
  return  signInWithPopup(auth , provider)
}
     const createUser = (email, pass) =>{
        return createUserWithEmailAndPassword(auth, email , pass)
     }

     const logInuser = (email, pass) =>{
        return signInWithEmailAndPassword(auth,email, pass)
     }
        const logOutUser = () =>{
            return signOut(auth)
        }


          const updateUser = (updatedata) =>{
        return updateProfile (auth.currentUser , updatedata)

    }

       


        useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

    const userInfo ={
     
        user,
        setUser,
         updateUser,
      createUser,
      logInuser,
      logOutUser,
      googlesignIn
    }
    return (
       <Authcontext value={userInfo}>
        {children}
       </Authcontext>
    );
};

export default AUthProvider;