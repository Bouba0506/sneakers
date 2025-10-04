import React from 'react'


const footerlist=[
    {
        title:"About",
        link:"Company"
    },
    {
        title:"Help",
        link:"Help Center"
    },
    {
        title:"FAQ",
        link:"faq"
    },
    {
        title:"Terms & Conditions",
        link:"Terms"
    },
]

export const Footer = () => {
  return (
    <div className='w-full bg-[#bfbcbcbb] p-6 mt-10 rounded-xl' id='about'>
        <div className='flex flex-wrap justify-between iteems-center gap-4'>
            {
                footerlist.map((items,index)=>(
                    <div key={index} className='flex flex-col items-center gap-2'>
                        <h1 className='text-2xl font-bold'>{items.title} </h1>
                        <p className='text-xl font-medium'>{items.link} </p>
                    </div>
                ))
            }
        </div>
        <div className='flex items-center justify-center gap-2 mt-4'>
            <span className='text-sm text-gray-500'>© 2025 Shoes App</span>
            <span className='text-sm text-gray-500'>Created By Bah Boubacar</span>
        </div>
    </div>
  )
}
