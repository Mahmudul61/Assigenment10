import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { BiSolidLike } from "react-icons/bi";
import Swal from 'sweetalert2';

const AllResCard = ({data}) => {
    const {cuisine,title,url,_id} = data

    const [like , setLike] = useState(0)
    const handelLikeCount = () =>{
      const newlike = like + 1 ;
      setLike(newlike) 
      const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});
Toast.fire({
  
  title: "! people interested in this recipe"
});
      
    }

    return (
        <div>
            <div className="card bg-base-100 w-72 h-72 shadow-sm">
  <figure className="px-10 pt-10">
    <img 
      src={url}
      alt="Shoes"
      className="rounded-xl object-cover" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title"> {title} </h2>
    <p>{cuisine}</p>
   <div  className='flex  justify-center items-center gap-5'>
     <button onClick={() => handelLikeCount()}  className='btn'><BiSolidLike size={20} /> </button> 
    <p className='text-xl'> {like} </p>
   </div>
    <div className="card-actions">
        <NavLink to={`/resDetls/${_id}`}>
     <button className="btn btn-primary">View Detiles</button>
        </NavLink>
 
    </div>
  </div>
</div>
        </div>
    );
};

export default AllResCard;