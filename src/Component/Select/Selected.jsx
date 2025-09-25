import React from "react";
import Resolved from "../Resolved/Resolved";

const Selected = ({ itemSeleCted, handalbtn }) => {
  const ReData = () => {
    handalbtn();
  };

  return (
    <div>
      <div className="h-[113px] w-[340px] md:p-5 p-3 shadow-md bg-white rounded-md mb-4">
        <h1 className="text-center font-semibold">{itemSeleCted.title}</h1>
        <button
          onClick={() => handalbtn()}
          className="text-center w-full rounded-md bg-green-500 p-1 mt-3"
        >
          Complete
        </button>
      </div>
    </div>
  );
};

export default Selected;
