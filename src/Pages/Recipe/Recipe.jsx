import React from 'react'
import { AiOutlineLike } from 'react-icons/ai';
import { Link } from 'react-router';

export default function Recipe({recipe}) {

 const { recipeTitle, photo, ingredients, instructions, cuisineType, preparationTime, categories, likes, _id } = recipe;

  return (
    <div>
        <div className="bg-white">
            <figure>
                <img
                src={photo}  alt="" className='w-full h-[220px] object-cover'/>
            </figure>
            <div className="card-body">
                <h2 className="card-title text-3xl font-extrabold">{recipeTitle}</h2>
                <p className='text-lg'><span className='font-bold'>Cuisine Type: </span>{cuisineType}</p>
                <p className='flex items-center text-xl gap-2'><AiOutlineLike />{likes}</p>
                
                {/* <p className='text-2xl font-semibold flex items-center'>Price: <span className='text-2xl text-red-500 font-extrabold ml-2'> ${price}</span><span className='text-base ml-2'> / Crate & Shipping</span></p> */}
                
                <Link to={`/recipe/${_id}`}>
                    <div className="card-actions ">
                        <button className="btn bg-black text-white w-full text-xl font-semibold pt-6 pb-6">View More</button>
                    </div>
                </Link>
                
            </div>
        </div>
    </div>
  )
}
