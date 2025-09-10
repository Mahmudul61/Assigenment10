import React, { use, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { Authcontext } from './AuthContext';
import Swal from 'sweetalert2';
import { FcGoogle } from "react-icons/fc";

const Registation = () => {
  const {createUser , googlesignIn , setUser,
         updateUser } = use(Authcontext)
  // console.log(userInfo);
    const [errorMsg, setErrorMsg] = useState(""); 
    const navigate = useNavigate()
  const handelRegister = (e) =>{
    e.preventDefault()
    const name = e.target.name.value;
    const url = e.target.url.value;
    const email = e.target.email.value;
    const pass = e.target.pass.value;

    

     if (pass.length < 8) {
      setErrorMsg("Password must be at least 8 characters long");
      return;
    }
    if (pass.toLowerCase() === pass) {
      setErrorMsg("Password must contain at least one uppercase letter");
      return;
    }
   if (!/[1234567890]/.test(pass)) {
  setErrorMsg("Password must contain at least one number (0–9)");
  return;
}
    if (
      !(
        pass.includes("!") || pass.includes("@") ||  pass.includes("#") ||  pass.includes("$") ||    pass.includes("%") ||   pass.includes("&")
         )
        )
          {
      setErrorMsg("Password must contain at least one special character (!,@,#,$,%,&)");
      return;
    }

    const newuser = {name, email, pass, url}
    console.log(newuser);
    
    createUser(email, pass)
    .then(res => {
      // console.log(res);
      const result = res.user
        updateUser({
          displayName: name,
          photoURL: url,
        })
          .then(() => {
            setUser({ ...result, displayName: name, photoURL: url });
            // navigate('/');

                  Swal.fire({
  position: "top-end",
  icon: "success",
  title: "You successfully registration",
  showConfirmButton: false,
  timer: 1500
});
          })
          .catch(console.log);
      
    } )
    .catch( error => {
      console.log(error);
      
    })
  }
  const handelGoogle = () =>{
          googlesignIn()
           .then(res => {
            const result = res.user
        navigate('/')
           setUser({
        ...result,
        displayName: result.displayName,
        photoURL: result.photoURL,
      });
         
          Swal.fire({
  position: "top-end",
  icon: "success",
  title: "You successfully registration",
  showConfirmButton: false,
  timer: 1500
});
      })
      .catch(err => {
        console.log(err.message);
      });

  }
    return (
        <div className='flex justify-center items-center mt-10 mb-10 '>
            
  
    <div className="card bg-base-100  w-full max-w-sm shrink-0 shadow-2xl
    ">
      <div className="card-body">
        <h1 className='text-2xl my-5 text-center font-bold'>Please Register Now</h1>
        <form onSubmit={handelRegister} className="form space-y-2">
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="username" />

               <label className="label">Photo Url</label>
          <input type="text" name='url' className="input" placeholder="url" />

               <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />

          <label className="label">Password</label>
          <input type="password" name='pass' className="input" placeholder="Password" />
                      {errorMsg && <p className="text-red-500 text-sm mt-2">{errorMsg}</p>}

          <div><a className="link link-hover">Forgot password?</a></div>
          <p className='text-sm'>Allready you have an Account? <NavLink to='/log'>
            <span className='text-blue-500 underline'>Please Login</span></NavLink> </p>
          <button className="btn btn-neutral w-full mt-4">  Register</button>
        </form>
         <button onClick={handelGoogle} className="btn btn-outline btn-primary w-full mt-3">
         <FcGoogle size={20} />   Continue with Google
          </button>
      </div>
    </div>
  </div>

    );
};

export default Registation;