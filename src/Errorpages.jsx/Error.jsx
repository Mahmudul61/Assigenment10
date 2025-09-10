import React from 'react';
import error from '../images/404-page-web-design-inspiration-01.jpg'
const Error = () => {
    return (
        <div className='flex justify-center items-center mt-32'>
           <div className='space-y-3'>
             <img className='w-96 rounded-3xl' src={error} alt="" />
            <h1 className='text-4xl text-center text-red-400 '>Your Page is Not Found  </h1>
           </div>
        </div>
    );
};

export default Error;