"use client";
import React, { useState } from "react";
import { cardsExplore } from "./constant";
import Image from "next/image";
import { Heart } from 'lucide-react';



export const CardsCollection = () => {
  const [category, setCategory] = useState("all");

  const filtercards =
    category === "all"
      ? cardsExplore
      : cardsExplore.filter((card) => card.category === category);

  return (
    <div className="flex flex-col space-y-4 my-10" id="women">
      <h1 className="text-3xl font-bold text-center">
        Explore Our Latest Collection
      </h1>
      <form className="flex flex-wrap  items-center md:w-2/3 gap-4">
        {[
          { id: "all", label: "All Arrivals" },
          { id: "popular", label: "Popular" },
          { id: "male", label: "Male" },
          { id: "female", label: "Female" },
          { id: "children", label: "Children" },
        ].map((opt,inde) => (
          <div key={inde} className="flex items-center gap-2">
            <input
              type="radio"
              id={opt.id}
              name="category"
              value={opt.id}
              checked={category === opt.id}
              onChange={(e) => setCategory(e.target.value)}
            />
            <label htmlFor={opt.id}>{opt.label} </label>
          </div>
        ))}
      </form>
      {/* card items */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6 md:mx-0 mx-auto">
        {filtercards.map((card, index) => (
          <div
            key={index}
            className="relative w-[250px] shadow-2xl  bg-[#cfcfcfe0] rounded-xl p-4 flex flex-col "
          >
            <span className="text-[8px] text-gray-500">{card.span}</span>
            <div className="flex items-center justify-between">
              <h5 className="text-sm font-bold text-black">{card.title}</h5>
              <p className="text-sm font-bold text-black">{card.price}</p>
            </div>
            {/* color styles */}
            <div className="flex items-center gap-1">
              {card.colorlist.map((color, index) => (
                <span
                  key={index}
                  className="w-2 h-2 rounded-full border border-gray-300"
                  style={{ backgroundColor: color }}
                ></span>
              ))}
            </div>
            {/* images container */}
            <div className="relative mt-4 mx-auto w-[180px] ">
              <Image
                src={card.image}
                alt={card.title}
                className="w-full h-full object-contain"
              />
            </div>
            {/* taille Shoes */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
             {card.taille.map((size,index) =>(
              <span key={index} className="w-8 h-8 p-2  flex items-center justify-center rounded-full border-2 border-white">
                {size}
              </span>
             ))}
            
            </div>
             <div className="flex items-center gap-2">
              <div className="w-8 h-8 p-2  flex items-center justify-center rounded-full bg-white">
             <Heart/>
             </div>
             <div className="w-16 p-2  flex items-center justify-center rounded-full bg-white">
             <span className="text-sm">Add+</span>
             </div>
             </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* slider cards */}
    </div>
  );
};
