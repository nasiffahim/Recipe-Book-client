import React from 'react'
import ErrorImage from "../../assets/error.png"
import { Link } from 'react-router'

export default function ErrorPage() {
  return (
    <div className='text-center'>
            <div className='flex justify-center items-center mt-12 mb-4'>
                <img src={ErrorImage} alt="" className='w-[600px] h-[600px] invert'/>
            </div>      
            <h1 className='font-extrabold text-3xl text-[#f43737] mb-6'>404 - Page Not Found</h1>
            <p className='font-bold text-lg mb-8'>Ooops! The page you're looking for doesn't exist</p>

            <Link to={"/"}>
                <button className='btn btn-neutral px-7 py-3.5 font-bold text-xl text-white rounded-sm mb-60 cursor-pointer'>Go Back Home</button>
            </Link>
            
        </div>
  )
}
