import React from 'react';
import { NavLink, useLoaderData, useNavigate } from 'react-router';

const AllresepisDetels = () => {
    const detels = useLoaderData();
    // console.log(detels);
    const {categories ,cuisine,Instructions,ingredients,text,time,title,url,_id} = detels
    
    const navigate = useNavigate()
    const handelBack = () =>{
            navigate('/recipies')
    }
    return (
        <div>
          
        
<div className="bg-base-100 shadow-sm flex flex-col md:flex-row justify-between items-center p-5">
  
  <div className="w-full md:w-1/2 flex justify-center mb-5 md:mb-0">
    <figure>
      <img
        className="w-72 h-72"
        src={url}
        alt={title}
      />
    </figure>
  </div>

  <div className="w-full md:w-1/2 space-y-3">
    <h2 className="text-center md:text-left text-2xl font-bold">{title}</h2>
    <h3>
      <span className="text-xl font-semibold">Ingredients required to prepare this</span>: 
      <span className="text-lg"> {ingredients} </span>
    </h3>
    <p><span className="text-lg font-semibold">Step</span> : {text} </p>
    <div className="flex flex-col md:flex-row justify-around items-start md:items-center gap-2">
      <p className="text-lg font-semibold">Cuisine : {cuisine}</p>
      <p className="text-lg font-semibold">Eat category : {categories}</p>
      <p className="text-lg font-semibold">It makes time : {time}</p>
    </div>
    <button 
      onClick={handelBack} 
      className="btn w-full border-blue-800 bg-white text-blue-700 rounded-2xl hover:bg-blue-600 hover:text-white hover:rounded-2xl"
    >
      GO Back
    </button>
  </div>

</div>


        </div>
    );
};

export default AllresepisDetels;

