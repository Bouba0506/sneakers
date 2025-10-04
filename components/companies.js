import React from 'react'
import { fila, puma, under ,chanel,balance,adidas,vans,reebok } from './assets'
import Image from 'next/image'
import { CardsCollection } from './cardsCollection'

export const logolist=[
    puma, fila, under,reebok,chanel,balance,adidas,vans
]


import { CircleChevronLeft,BadgeDollarSign } from 'lucide-react';

const support=[
  {
    title:"30 Days returns policy",
    para:"Product returns are subject to a 30-day return policy. We offer free returns within 30 days of purchase.",
    icon: CircleChevronLeft
  },
   {
    title:"Top Quality Products",
    para:"We always provide the best quality products. We use only the highest quality materials to ensure that our products are durable and long-lasting.",
    icon: BadgeDollarSign
  },
]

export const Companies = () => {
  return (
    <div className='w-full flex flex-col space-y-4 justify-center' id='new'>
        <h1 className='text-2xl font-bold text-black text-center'>Trusted By Top Companies</h1>
        <div className='w-full flex justify-center flex-wrap items-center'>
            <div className='grid md:grid-cols-4 grid-cols-2 gap-4 w-full'>
            {
                logolist.map((logo,index)=>(
                    <div key={index} className='relative w-[200px] h-[90px] bg-[#dbd5d56f] rounded-xl p-4 '>
                        <Image src={logo} alt="logo" className='objct-contain w-full h-full' />
                    </div>
                ))
            }
        </div>
        </div>
        {/*cards Explore  */}
        <CardsCollection/>

        {/* Politics and Support */}
      <div className="flex flex-col my-10 gap-4 items-center">
        <h1 className="text-4xl font-bold ">We Support By</h1>
        <div className="flex items-center gap-4">
          {
            support.map((supp,port)=>(
          <div key={port} className="bg-[#e3e3e3] rounded-xl p-2 flex flex-col items-center gap-2">
            <supp.icon />
            <h4 className="uppercase text-xl font-bold">{supp.title} </h4>
            <p className="text-sm text-gray-500 text-center">{supp.para} </p>
          </div>
            ))
          }
          
        </div>
      </div>
    </div>
  )
}
