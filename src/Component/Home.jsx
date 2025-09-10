import React from 'react';
import Banar from '../Banar/Banar';
import Othercards from '../Estrasection/OthersCard';
// import TopReceipsCard from '../Estrasection/TopReceipsCard';
import AllResCard from '../All Cards/AllResCards';
import { useLoaderData } from 'react-router';

const Home = () => {
    const datas = useLoaderData();
  const limitedData = datas.slice(0, 6);
    return (
        <div>
            <Banar></Banar>
             <div>
             <h1 className="text-3xl font-bold mb-5 text-center">
        Popular Recipes
      </h1>

      <div className="grid grid-cols-1 gap-5 bg-blue-50 p-20 md:grid-cols-2 lg:grid-cols-3 ">
        {limitedData.map((data) => (
          <AllResCard key={data._id} data={data} />
        ))}
      </div>
        </div>
            
            
            <Othercards></Othercards>
        </div>
    );
};

export default Home;