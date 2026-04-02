"use client"
import Image from 'next/image'
import React, { use } from 'react'
import { AnimatedButton } from "@/components/ui/animated-button"
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'

const Header = () => {

  const { user } = useUser();

  const shimmerLinkClasses = `
  relative cursor-pointer text-black transition-colors duration-500 ease-in-out hover:text-orange-600
  after:content-[''] 
  after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full 
  after:bg-gradient-to-r after:from-transparent after:via-primary after:to-transparent 
  after:bg-[length:300%_100%] after:opacity-0 after:transition-opacity after:duration-500 
  hover:after:opacity-100 hover:after:animate-[shimmer_2s_linear_infinite]
`;

  return (
    <div className='flex items-center justify-between p-4'>
      <div className="flex gap-2 items-center ">
        <Image src={"/uiuxpilotLogo.png"} alt='logo' width={40} height={40} />
        <h2 className='text-xl font-semibold'>
          <span className='text-orange-600'> UIUX </span> Pilot
        </h2>
      </div>

      <ul className='flex gap-5 items-center text-lg'>
        <li className={shimmerLinkClasses}>Home</li>
        <li className={shimmerLinkClasses}>About</li>
        <li className={shimmerLinkClasses}>Pricing</li>
      </ul>

      {!user ?
        <SignInButton mode='modal'><AnimatedButton>Get Started</AnimatedButton></SignInButton>
        :
        <UserButton />
      }


    </div>
  )
}

export default Header