import React, { useContext, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { Authcontext } from './AuthContext';
import Swal from 'sweetalert2';
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const { logInuser , googlesignIn, setUser } = useContext(Authcontext);
  const [errorMsg, setErrorMsg] = useState(""); 
  const  location = useLocation()
  console.log(location);
  const navigate = useNavigate()

  const handelLogin = (e) => {
    e.preventDefault();
    setErrorMsg(""); 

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
    if (pass.includes([0-9])) {
      setErrorMsg("Password must contain at least one number");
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

    
    logInuser(email, pass)
      .then((result) => {
        console.log("Login Success:", result.user);
        navigate(`${location.state? location.state : '/'}`)
      })
      .catch((error) => {
        setErrorMsg(error.message);
      });
  };
const handelGoogle = () =>{
          googlesignIn()
           .then(res => {
            const result = res.user
        // console.log("Google Sign-In:", result);
           setUser({
        ...result,
        displayName: result.displayName,
        photoURL: result.photoURL,
      });
                 navigate(`${location.state? location.state : '/'}`)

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
    <div className="flex justify-center items-center mt-10 mb-10">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <form onSubmit={handelLogin} className="form space-y-2">
            <h1 className="text-2xl my-5 text-center font-bold">Login</h1>

            <label className="label">Email</label>
            <input  type="email"
              name="email"   className="input"    placeholder="Email"    required
            />

            <label className="label">Password</label>
            <input type="password" name="pass" className="input" placeholder="Password"
              required
            />

          
            {errorMsg && <p className="text-red-500 text-sm mt-2">{errorMsg}</p>}

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <p className="text-sm">
              You don't have an Account?
              <NavLink to="/Reg">
                <span className="text-blue-500 underline"> Please Register</span>
              </NavLink>
            </p>
            <button className="btn btn-neutral w-full mt-4">Login</button>
          </form>
            <button onClick={handelGoogle} className="btn btn-outline btn-primary w-full mt-3">
                   <FcGoogle size={20} />   Continue with Google
                    </button>
        </div>
      </div>
    </div>
  );
};

export default Login;


