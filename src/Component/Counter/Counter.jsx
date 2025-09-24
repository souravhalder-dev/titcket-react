import React from "react";
import bgimg from "../../assets/vector1.png";

const Counter = () => {
  return (
    <div>
      <div className="flex flex-col md:flex-row max-w-[1600px] mx-auto p-4 gap-5 bg-gray-100">
        {/* In-Progress */}
        <div className="relative text-white text-2xl w-full h-[250px] rounded-md bg-gradient-to-br from-[#632ee3] to-[#9f62f2] flex flex-col justify-center items-center overflow-hidden">
          <img
            className="absolute left-0 top-0 h-full object-cover opacity-20"
            src={bgimg}
            alt=""
          />
          <img
            className="absolute right-0 top-0 h-full object-cover opacity-20 scale-x-[-1]"
            src={bgimg}
            alt=""
          />
          <h3>In-Progress</h3>
          <p className="font-bold text-3xl">0</p>
        </div>

        {/* Resolved */}
        <div className="relative text-white text-2xl w-full h-[250px] rounded-md bg-gradient-to-r from-[#54cf68] to-[#00827a] flex flex-col justify-center items-center overflow-hidden">
          <img
            className="absolute left-0 top-0 h-full object-cover opacity-20"
            src={bgimg}
            alt=""
          />
          <img
            className="absolute right-0 top-0 h-full object-cover opacity-20 scale-x-[-1]"
            src={bgimg}
            alt=""
          />
          <h3>Resolved</h3>
          <p className="font-bold text-3xl">0</p>
        </div>
      </div>
    </div>
  );
};

export default Counter;
