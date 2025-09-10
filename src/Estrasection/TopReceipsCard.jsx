import React from 'react';
import { useLoaderData } from 'react-router';

const TopReceipsCard = () => {
     const datas = useLoaderData();
  const limitedData = datas.slice(0, 6);
    return (
        <div>
             <h1 className="text-3xl font-bold mb-5 text-center">
        Popular Recipes
      </h1>

      <div className="grid grid-cols-1 gap-5 bg-base-200 p-10 md:grid-cols-3 lg:grid-cols-4">
        {limitedData.map((data) => (
          <AllResCard key={data._id} data={data} />
        ))}
      </div>
        </div>
    );
};

export default TopReceipsCard;