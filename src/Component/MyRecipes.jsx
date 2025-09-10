import React, { use,  useEffect, useState } from "react";
import { NavLink} from "react-router";
import { Authcontext } from "../Auth/AuthContext";
import MyRecipeCard from "../All Cards/MyRecipeCard";

const MyRecipes = () => {
  const { user } = use(Authcontext);

  
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/myRecipes/${user.email}`,{
        method: 'GET'
      })
        .then((res) => res.json())
        .then((data) => setRecipes(data));
    }
  }, [user]);

   const handleDeleteFromState = (id) => {
    setRecipes((prev) => prev.filter((recipe) => recipe._id !== id));
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5 text-center">My Recipes</h1>
  

      <div className="grid grid-cols-1 gap-5  " >
        {
          recipes.map( myrecpie => <MyRecipeCard
             key={myrecpie._id} 
             myrecpie={myrecpie}
             handleDeleteFromState={handleDeleteFromState}
             ></MyRecipeCard>  )
        }
      </div>
    </div>
  );
};

export default MyRecipes;
