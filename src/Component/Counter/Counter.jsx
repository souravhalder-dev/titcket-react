import React from "react";
import bgimg from "../../assets/vector1.png";

const Counter = ({ Count, ResolveCount }) => {
  return (
    <div>
      <div className="flex flex-col md:flex-row max-w-[1600px] p-4 mx-auto gap-5 bg-gray-100">
        <div
          //   style={{ backgroundImage: `url(${bgimg}),`, backgroundSize: "cover" }}
          className={` relative text-white text-2xl w-full h-[250px] rounded-md bg-gradient-to-br from-[#632ee3] to-[#9f62f2]  flex-col flex justify-center items-center`}
        >
          <img className="absolute left-0 " src={bgimg} alt="" />
          <img className="absolute right-0 scale-x-[-1]" src={bgimg} alt="" />
          <h3 className="">In-Progress</h3>
          <p className="font-bold text-3xl">{Count}</p>
        </div>
        <div className="relative text-white text-2xl w-full h-[250px] rounded-md bg-gradient-to-r from-[#54cf68] to-[#00827a] flex-col flex justify-center items-center">
          <img className="absolute left-0 " src={bgimg} alt="" />
          <img className="absolute right-0 scale-x-[-1]" src={bgimg} alt="" />
          <h3>Resolved</h3>
          <p className="font-bold text-3xl">{ResolveCount}</p>
        </div>
      </div>
    </div>
  );
};

export default Counter;
