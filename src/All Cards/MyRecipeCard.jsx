import React from 'react';
import { NavLink } from 'react-router';
import { MdModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import Swal from 'sweetalert2';

const MyRecipeCard = ({myrecpie,handleDeleteFromState}) => {
    console.log(myrecpie);
    const {categories ,cuisine,Instructions ,time,title,url,_id,recipeId} = myrecpie
    
     const handleDelete = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/AllRecipes/${recipeId}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your recipe has been deleted.", "success");
                handleDeleteFromState(_id); // 
            }
          });
      }
    });
  };

    return (
        <div>
          <div className="bg-orange-50 rounded-3xl shadow-sm flex flex-col md:flex-row justify-between items-center p-5">
  
  {/* Image part */}
  <div className="w-full md:w-1/2 flex justify-center mb-5 md:mb-0">
    <figure>
      <img
        className="w-72 h-72 rounded-2xl"
        src={url}
        alt={title}
      />
    </figure>
  </div>

  {/* Text part */}
  <div className="w-full md:w-1/2 space-y-3">
    <h2 className="text-center md:text-left text-2xl font-bold">{title}</h2>
    <div className=" gap-2">
      <p className="text-lg font-semibold">Cuisine : {cuisine}</p>
      <p className="text-lg font-semibold">Eat category : {categories}</p>
      <p className="text-lg font-semibold">It makes time : {time}</p>
    </div>
      <div className='flex gap-4'>
        <NavLink to={`/myrecipes/updatemyrecipe/${_id}`} >
              <button className='btn  bg-blue-50' ><MdModeEditOutline />
</button>
        </NavLink>
        <NavLink onClick={handleDelete} >
              <button className='btn' ><MdDelete />

</button>
        </NavLink>
     

      </div>
  </div>

</div>
        </div>
    );
};

export default MyRecipeCard;