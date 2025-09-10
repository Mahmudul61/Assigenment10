import React, {  } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import { Authcontext } from '../Auth/AuthContext';

const UpdateRacepe = () => {
    // const {user} = use(Authcontext)
    // console.log(user);
    
const datas = useLoaderData()
console.log(datas);

const {cuisine, Ingredients , text ,time,title,url,_id,} = datas
    const handelUpdate = (e) =>{
          e.preventDefault()
           const form = e.target;
        const formData = new FormData(form);
        console.log(formData.entries());
        const UpdatedRecipe = Object.fromEntries(formData.entries())
        console.log(UpdatedRecipe);

        fetch(`http://localhost:3000/AllRecipes/${_id}`,{
                method: 'PUT',
                headers:{
                    'content-type' : 'application/json'
                },
                body: JSON.stringify(UpdatedRecipe)
        }).then(res => res.json())
        .then( data => {
            console.log(data);
            if(data.modifiedCount){
                    Swal.fire({
  title: "You Successfully Update Your recipe",
  icon: "success",
  draggable: true
});
            }
        })
    }
    return (
        <div>
            
              <div className='w-11/12 mx-auto'>
                        <h1 className='text-4xl text-blue-700 text-center mt-10'>Updated Your Recipe</h1>
                        <div className='mt-20 bg-blue-100 rounded-2xl p-5'>
                            <form onSubmit={handelUpdate} >
                                <div className='grid grid-cols-2 gap-5 dark'>
                                    <fieldset>
                                        <legend className="fieldset-legend">Title</legend>
                                        <input type="text" name='title' defaultValue={title} className="input w-full" placeholder="Type here" />
                                    </fieldset>
                                    <fieldset>
                                        <legend className="fieldset-legend">Ingredients</legend>
                                        <input type="text" defaultValue={Ingredients} name='ingredients'  className="input w-full" placeholder="Type here" />
                                    </fieldset>
                                    <fieldset>
                                        <legend className="fieldset-legend">Preparation Time</legend>
                                        <input type="text" defaultValue={time} name='time'    className="input w-full" placeholder="Type here" />
                                    </fieldset>
                                    <fieldset>
                                        <legend className="fieldset-legend">Cuisine Type</legend>
                                        <select defaultValue={cuisine} name='cuisine'className="select select-bordered w-full">
                                            <option value="Italian">Italian</option>
                                            <option value="Mexican">Mexican</option>
                                            <option value="Indian">Indian</option>
                                            <option value="Chinese">Chinese</option>
                                            <option value="Bangale">Bangale</option>
                                            <option value="Others">Others</option>
                                        </select>
                                    </fieldset>
                                    <fieldset>
                                        <legend className="fieldset-legend">Instructions</legend>
                                        <textarea defaultValue={text} name="text"  className='bg-white p-2 w-full' rows={6} placeholder='Type instructions here'></textarea>
                                    </fieldset>
                                    <fieldset>
                                        <legend className="fieldset-legend">Categories</legend>
                                        <div className="flex flex-col gap-2">
                                            <label><input type="checkbox" name="categories" value="Breakfast" className="mr-2" />Breakfast</label>
                                            <label><input type="checkbox" name="categories" value="Lunch" className="mr-2" />Lunch</label>
                                            <label><input type="checkbox" name="categories" value="Dinner" className="mr-2" />Dinner</label>
                                            <label><input type="checkbox" name="categories" value="Dessert" className="mr-2" />Dessert</label>
                                            <label><input type="checkbox" name="categories" value="Vegan" className="mr-2" />Vegan</label>
                                        </div>
                                    </fieldset>
                                    <h1 className='text-2xl flex justify-center items-center gap-3'>  : <span>0</span> </h1>
                                    <fieldset>
                                        <legend className="fieldset-legend">Image URL</legend>
                                        <input type="text" defaultValue={url} name='url' className="input w-full" placeholder="Type here" />
                                    </fieldset>
                                </div>
                                <input className='btn w-full mt-5 bg-blue-300' type="submit" value='Add New Recipe' />
                            </form>
                        </div>
                    </div>
        </div>
    );
};

export default UpdateRacepe;