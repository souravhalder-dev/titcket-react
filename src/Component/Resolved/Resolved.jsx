import React from "react";

const Resolved = ({ handalbtn, Selecte }) => {
  //   console.log(Selecte);
  const handalbtnR = () => {
    handalbtn();
  };

  return (
    <div>
      <div>
        <div className="h-[113px] w-[340px] md:p-5 p-3 shadow-md bg-white rounded-md mb-4">
          <h1 className="text-center font-semibold">{Selecte.title}</h1>
          <button
            onClick={() => handalbtnR()}
            className="text-center w-full rounded-md bg-green-500 p-1 mt-3"
          >
            Complete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Resolved;
