import React from 'react';
import Chefs1   from '../Chefs image/Chefs 2.jpg';
import Chefs2   from '../Chefs image/Chefs 3.jpg';
import Chefs3   from '../Chefs image/Chefs 4.jpg';
import Chefs4   from '../Chefs image/Chefs 5.jpeg';
import Chefs5   from '../Chefs image/Chefs8.jpeg';
import Chefs6   from '../Chefs image/Chefs 9.webp';
import Chefs7   from '../Chefs image/Chefs 10.jpg';
import Chefs8   from '../Chefs image/chefs 11.jpeg';
import Chefs9   from '../Chefs image/chefs 12.jpeg';
const Othercards = () => {
    return (
        <div  >
  <h2 className="text-3xl font-bold my-6 text-center">Quick Cooking Tips</h2>

            <section className="py-12 p-10 bg-yellow-50 text-center ">
  <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-2">Tip 1</h3>
      <p>Always preheat your oven for even cooking.</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-2">Tip 2</h3>
      <p>Use fresh herbs to enhance flavor.</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-2">Tip 3</h3>
      <p>Keep knives sharp for faster and safer chopping.</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-2">Tip 4</h3>
      <p>Measure ingredients accurately for consistent results.</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-2">Tip 5</h3>
      <p>Rest meat after cooking to keep it juicy.</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-2">Tip 6</h3>
      <p>Clean as you go to save time and avoid mess.</p>
    </div>

  </div>
</section>
        
          <h2 className="text-3xl font-bold my-16 text-center ">Our Expert Chefs  </h2>


            <section className="py-12 p-10 bg-gray-100 text-center">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs1}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">John Doe</h3>
      <p className="text-gray-600 mt-2">Italian Cuisine Expert</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs2}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">Jane Smith</h3>
      <p className="text-gray-600 mt-2">Mexican Food Specialist</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs3}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">Alice Lee</h3>
      <p className="text-gray-600 mt-2">Dessert Master</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs4}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">Emma Wilson</h3>
      <p className="text-gray-600 mt-2">French Cuisine Specialist</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs5}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">David Johnson</h3>
      <p className="text-gray-600 mt-2">Chinese Cuisine Master</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs6}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">Sophia Davis</h3>
      <p className="text-gray-600 mt-2">Vegan Recipes Expert</p>
    </div>

        <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs7}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">Liam Martinez</h3>
      <p className="text-gray-600 mt-2">Mexican Street Food Specialist</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs8}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">Olivia Taylor</h3>
      <p className="text-gray-600 mt-2">Dessert & Pastry Master</p>
    </div>

    <div className="p-4 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300">
      <img src={Chefs9}  className="w-32 h-32 mx-auto rounded-full" />
      <h3 className="text-xl font-semibold mt-4">Suborna</h3>
      <p className="text-gray-600 mt-2">Quick Snack Expert</p>
    </div>
  </div>
</section>

        </div>
    );
};

export default Othercards;