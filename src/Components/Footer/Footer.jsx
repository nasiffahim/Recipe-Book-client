import React from 'react'
import NavbarLogo from "../../assets/navLogo.png";
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";

export default function Footer() {
  return (
    <div className='bg-black'>
       <div className='w-11/12 mx-auto pt-10'>
          <div>
            <img src={NavbarLogo} alt="" className='w-60 h-18 brightness-0 invert'/>
          </div>
          <p className='text-white text-base border-b-2 pb-5 border-[#646463] pt-3'>No matter what you crave about, Recipe Book got  your back!<br /> Exclusive cusine, fresh foods and recipes just for you.</p>

          <div className='flex justify-between w-8/12 mx-auto py-10 text-white'>
            <div>
              <ul className='space-y-2'>
                <li className='text-xl font-bold'>About Us</li>
                <li>Our Mission</li>
                <li>How It Works</li>
                <li>Careers</li>
              </ul>
            </div>

            <div>
              <ul className='space-y-2'>
                <li className='text-xl font-bold'>Support</li>
                <li>FAQs & Help Center</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
              </ul>
            </div>

            <div className='space-y-2'>
                <p className='text-xl font-bold'>Contact Us</p>
              <ul className='flex justify-between'>
                <li className='text-2xl font-bold'><FaFacebook /></li>
                <li className='text-2xl font-bold'><FaSquareXTwitter /></li>
                <li className='text-2xl font-bold'><FaInstagramSquare /></li>
              </ul>
            </div>
          </div>

          <p className='text-center text-white pb-4'>Copyright © 2025  ｜  Recipe Book  ｜  Terms of Service  ｜  Privacy Policy  ｜  Contact Us</p>
        </div>
    </div>

   
  )
}
