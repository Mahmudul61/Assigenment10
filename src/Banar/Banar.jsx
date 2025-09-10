import React from 'react';
import bg from '../images/Banar recipi.jpg';
import slider1 from '../images/new recipi.jpg'
import slider2 from '../images/recepi banar other.jpg'
import slider3 from '../images/slide.jpeg'
import slider4 from '../images/slider recipi 3.webp'
import { NavLink } from 'react-router';

const Banar = () => {
  return (
    <div className="relative h-[730px] rounded-xl flex justify-center items-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center rounded-xl"
        style={{ backgroundImage: `url(${bg})`, opacity: 0.3 }}
      ></div>

      <div className="relative carousel h-92 w-11/12">
        <div id="slide1" className="carousel-item relative w-full">
        
          <div  className="absolute inset-0 bg-cover bg-center rounded-3xl flex justify-center items-center flex-col gap-7"
        style={{ backgroundImage: `url(${slider1})`}}>
            <p className='text-3xl font-sans'>Click below to see all types of cooking recipes.
            </p>
                    <NavLink to='recipies'>  <button className='btn bg-green-100'>view All Recipe</button>
</NavLink>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a href="#slide4" className="btn btn-circle">❮</a>
            <a href="#slide2" className="btn btn-circle">❯</a>
          </div>
        </div>

        <div id="slide2" className="carousel-item relative w-full">
         <div  className="absolute inset-0 bg-cover bg-center rounded-3xl flex justify-center items-center flex-col gap-7"
        style={{ backgroundImage: `url(${slider2})`}}>
            <p className='text-3xl font-sans'>Click below to see all types of cooking recipes.
            </p>
                    <NavLink to='recipies'>  <button className='btn bg-green-100'>view All Recipe</button>
</NavLink>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a href="#slide1" className="btn btn-circle">❮</a>
            <a href="#slide3" className="btn btn-circle">❯</a>
          </div>
        </div>

        <div id="slide3" className="carousel-item relative w-full">
        <div  className="absolute inset-0 bg-cover bg-center rounded-3xl flex justify-center items-center flex-col gap-7"
        style={{ backgroundImage: `url(${slider3})`}}>
            <p className='text-3xl font-sans'>Click below to see all types of cooking recipes.
            </p>
                    <NavLink to='recipies'>  <button className='btn bg-green-100'>view All Recipe</button>
</NavLink>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a href="#slide2" className="btn btn-circle">❮</a>
            <a href="#slide4" className="btn btn-circle">❯</a>
          </div>
        </div>

        <div id="slide4" className="carousel-item relative w-full">
       <div  className="absolute inset-0 bg-cover bg-center rounded-3xl flex justify-center items-center flex-col gap-7"
        style={{ backgroundImage: `url(${slider4})`}}>
            <p className='text-3xl text-black font-sans'>Click below to see all types of cooking recipes.
            </p>
                    <NavLink to='recipies'>  <button className='btn bg-green-300'>view All Recipe</button>
</NavLink>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a href="#slide3" className="btn btn-circle">❮</a>
            <a href="#slide1" className="btn btn-circle">❯</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banar;
