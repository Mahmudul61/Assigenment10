import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import AllResCard from '../All Cards/AllResCards';


const Allrecepis = () => {
    const datas = useLoaderData();
    const [selectedCuisine, setSelectedCuisine] = useState('All'); 

    
    const getFilteredData = () => {
        return datas.filter((data) => 
            selectedCuisine === 'All' || data.cuisine === selectedCuisine
        );
    };

    return (
        <div>
            <h1 className='text-3xl font-bold mb-5'>All Recipes</h1>

            <div className=' flex justify-center '>
                <select 
                value={selectedCuisine} 
                onChange={(e) => setSelectedCuisine(e.target.value)}
                className='select select-bordered w-72 mb-5 '
            >
                <option value="All">All</option>
                <option value="Italian">Italian</option>
                <option value="Mexican">Mexican</option>
                <option value="Indian">Indian</option>
                <option value="Chinese">Chinese</option>
                <option value="Bangale">Bangale</option>
                <option value="Others">Others</option>
            </select>

            </div>
         
            <div className='grid grid-cols-1 gap-5 bg-base-200 p-10 md:grid-cols-3 lg:grid-cols-4'>
                {getFilteredData().map((data) => (
                    <AllResCard key={data._id} data={data} />
                ))}
            </div>
        </div>
    );
};

export default Allrecepis;
