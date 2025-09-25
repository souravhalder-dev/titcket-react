import React from "react";

const Selected = ({ itemSeleCted }) => {
  return (
    <div>
      <div className="h-[113px] w-[358px] p-5 shadow-md bg-white rounded-md mb-4">
        <h1 className="text-center font-semibold">{itemSeleCted.title}</h1>
        <button className="text-center w-full rounded-md bg-green-500 p-1 mt-3">
          Complete
        </button>
      </div>
    </div>
  );
};

export default Selected;
