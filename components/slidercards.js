"use client"
import React, { useEffect, useState } from 'react'
import { sliderCards } from './constant'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const Slidercards = () => {

    const [visibleCards,setVisibleCards]=useState(2);
    const [curr, setCurr] = useState(0)

useEffect(()=>{
    const handleResize=()=>{
        if(window.innerWidth<768){
        setVisibleCards(1);
    }else{
        setVisibleCards(2);
    }
    };
    window.addEventListener('resize',handleResize);
    return ()=> window.removeEventListener('resize',handleResize);
},[]);


    const prev = () => {
        setCurr((curr) =>
            curr === 0 ? Math.max(sliderCards.length - visibleCards, 0) : curr - visibleCards
        )
    }

    const next = () => {
        setCurr((curr) =>
            curr >= sliderCards.length - visibleCards ? 0 : curr + visibleCards
        )
    }

    const totalPages=Math.ceil(sliderCards.length/visibleCards);
    const currentPage=Math.floor(curr/visibleCards)+1;

    
    return (
        <div className='my-10 w-full flex flex-col items-center'>
            <h1 className='text-3xl font-bold text-center uppercase'>Explore Our Latest Collection</h1>
            <div className='w-full relative  mt-5 overflow-hidden py-4 '>
                {/* Arrows slider */}
                <div className='flex items-center absolute top-1 right-0 gap-2'>
                    <div className='w-8 h-8 flex items-center justify-center rounded-full border border-amber-300 cursor-pointer'>
                        <ArrowLeft onClick={prev} className='w-4 h-4 text-black' />
                    </div>
                    <span className='text-sm'>{currentPage}/{totalPages} </span>
                    <div className='w-8 h-8 flex items-center justify-center rounded-full border border-amber-300 cursor-pointer'>
                        <ArrowRight onClick={next} className='w-4 h-4 text-black' />
                    </div>
                </div>

                {/* slider */}
                <div className='flex transition-transform duration-500 mt-3'
                     style={{ transform: `translateX(-${curr * (100 / visibleCards)}%)` }}
                >
                    {
                        sliderCards.map((card, index) => (
                            <div key={index} className={`flex-none w-1/2 p-3 ${visibleCards===1 ? 'w-full':'w-1/2' }`} >
                               
                                <div className='relative w-full h-[300px] rounded-xl overflow-hidden'>
                                    <Image src={card.imgitems} alt='imgcoll' className='w-full h-full object-cover'/>
                                    <div className='absolute top-0 left-0 w-full h-full flex flex-col space-y-3 items-center justify-center bg-black/30'>
                                        <h1 className='text-2xl font-bold text-white'>{card.title}</h1>
                                        <p className='text-xl text-white'>{card.nbitems}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
