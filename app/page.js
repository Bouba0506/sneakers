
import { Design1, Design2, jordan } from '@/components/assets';
import { Companies } from '@/components/companies';
import { Slidercards } from '@/components/slidercards';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';
export default function Home() {
  return (
   <section className='w-full px-6' id='home'>
    <div className='w-full px-4 md:my-32 my-10 bg-[#dbd5d56f] p-2 rounded-lg'>
    <div className="w-full flex items-center">
       <div className='grid md:grid-cols-2 grid-cols-1 items-center'>
        <div className="flex flex-col  lg:w-1/4">
         <div className="flex flex-col w-full">
          <h1 className="text-xl font-bold text-black">AIR FORCE</h1>
          <h2 className="text-xl text-gray-500 uppercase">sky striker</h2>
          <h2 className="text-xl text-gray-500 uppercase">aero step</h2>
         </div>
       </div>
       <div className='relative  lg:w-[600px] md:-ml-32 ml-0  h-[300px]'>
        <Image src={Design2} alt='jordan'  className='w-full h-[300px] object-contain  ' />
      
       </div>
       </div>
       {/* minu slider */}
      <div className='lg:flex flex-col hidden items-center w-1/3 mt-40  space-y-2'>
        {/* arrow */}
        <div className='flex gap-2 items-center'>
          <div className='w-8 h-8 flex items-center justify-center rounded-full bg-white'>
            <ArrowLeft className='w-4 h-4 text-black' />
          </div>
          <div className='w-8 h-8 rounded-full flex items-center justify-center bg-white'>
            <ArrowRight className='w-4 h-4 text-black' />
          </div>
        </div>
        <span className='text-lg text-gray-500'>
          Step into a world where fashion meets function, and walk with confidence in evere step!
        </span>
      </div>
    </div>
     <div className="md:flex hidden justify-between items-end w-full px-2">
          <h2 className="text-xl text-gray-500 uppercase">2025-present</h2>

          <div className="rounded-4xl bg-white text-black p-2 flex gap-2 items-center w-40">
            <span >Start Shopping</span>
            <ArrowRight className="w-4 h-4 text-black" /> 
          </div>
          

         </div>
    </div>
    <Companies/>
    <Slidercards/>
   </section>
  );
}
